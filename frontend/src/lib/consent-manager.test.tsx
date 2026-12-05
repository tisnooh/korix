// @vitest-environment jsdom
import React from "react";
import { act, cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

const state = vi.hoisted(() => {
  let resolve!: (value: unknown) => void;
  const ready = new Promise((done) => { resolve = done; });
  return {
    consent: "accepted",
    ready,
    resolve,
    imported: vi.fn(),
    client: { init: vi.fn(), opt_in_capturing: vi.fn(), opt_out_capturing: vi.fn(), reset: vi.fn(), capture: vi.fn() },
  };
});

vi.mock("posthog-js", async () => {
  await state.ready;
  state.imported();
  return { default: state.client };
});
vi.mock("@/lib/analytics-consent", () => ({
  readAnalyticsConsent: () => state.consent,
  saveAnalyticsConsent: (value: string) => { state.consent = value; },
}));
vi.mock("next/link", () => ({ default: ({ children }: { children: React.ReactNode }) => children }));

import { ConsentManager } from "../components/ConsentManager";

beforeEach(() => {
  vi.stubGlobal("React", React);
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "test-key");
  state.consent = "accepted";
  vi.clearAllMocks();
});
afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("does not initialize analytics when consent is refused during the import", async () => {
  render(<ConsentManager />);
  await act(async () => {
    state.consent = "refused";
    window.dispatchEvent(new Event("korix:consent"));
  });
  await act(async () => { state.resolve(undefined); await state.ready; });
  await waitFor(() => expect(state.imported).toHaveBeenCalledOnce());
  expect(state.client.init).not.toHaveBeenCalled();
  expect(state.client.opt_in_capturing).not.toHaveBeenCalled();
});

it("initializes after acceptance and stops tracking immediately on refusal", async () => {
  render(<ConsentManager />);
  await waitFor(() => expect(state.client.init).toHaveBeenCalledOnce());
  expect(state.client.opt_in_capturing).toHaveBeenCalledOnce();
  window.dispatchEvent(new CustomEvent("korix:conversion", { detail: { event: "contact_form_sent" } }));
  expect(state.client.capture).toHaveBeenCalledWith("contact_form_sent");
  state.client.capture.mockClear();
  await act(async () => {
    state.consent = "refused";
    window.dispatchEvent(new CustomEvent("korix:conversion", { detail: { event: "contact_form_sent" } }));
    window.dispatchEvent(new Event("korix:consent"));
  });
  expect(state.client.capture).not.toHaveBeenCalled();
  expect(state.client.opt_out_capturing).toHaveBeenCalledOnce();
});

it("opts out when leaving the shell and resumes after an accepted remount", async () => {
  const shell = render(<ConsentManager />);
  await waitFor(() => expect(state.client.opt_in_capturing).toHaveBeenCalledOnce());
  shell.unmount();
  expect(state.client.opt_out_capturing).toHaveBeenCalledOnce();
  state.client.capture.mockClear();
  window.dispatchEvent(new CustomEvent("korix:conversion", { detail: { event: "demo_submit" } }));
  expect(state.client.capture).not.toHaveBeenCalled();
  render(<ConsentManager />);
  await waitFor(() => expect(state.client.opt_in_capturing).toHaveBeenCalledTimes(2));
});
