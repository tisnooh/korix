import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/contact/route";
import { sendContactLead } from "@/lib/email";

vi.mock("@/lib/email", () => ({ sendContactLead: vi.fn() }));
vi.mock("@/lib/rate-limit", () => ({
  checkRateLimit: () => ({ allowed: true, retryAfter: 0 }),
}));

const url = "https://korix.example/api/contact";

function request(body: BodyInit, contentType = "application/json") {
  return new Request(url, {
    method: "POST",
    headers: { "content-type": contentType, origin: "https://korix.example" },
    body,
    duplex: "half",
  } as RequestInit & { duplex: "half" });
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.stubEnv("CONTACT_API_ENABLED", "true");
    vi.resetAllMocks();
  });

  afterEach(() => vi.unstubAllEnvs());

  it("distingue le type JSON d’un autre type et évite tout envoi", async () => {
    expect((await POST(request("{}", "application/json-seq"))).status).toBe(415);
    expect(sendContactLead).not.toHaveBeenCalled();
  });

  it("limite la taille lue sans en-tête de longueur", async () => {
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new Uint8Array(14_000));
        controller.enqueue(new Uint8Array(14_000));
        controller.close();
      },
    });

    expect((await POST(request(body))).status).toBe(413);
    expect(sendContactLead).not.toHaveBeenCalled();
  });

  it("confirme une demande valide après le relais d’envoi", async () => {
    vi.mocked(sendContactLead).mockResolvedValue({ id: "recette-locale" });
    const data = {
      name: "Camille Test", company: "Atelier de test", email: "camille@example.com",
      projectType: "Site vitrine", budget: "Budget à définir", timeline: "À définir ensemble",
      description: "Vérification locale du formulaire et de son relais de messagerie.", consent: true,
      startedAt: Date.now() - 10_000,
    };
    const response = await POST(request(JSON.stringify(data), "application/json; charset=utf-8"));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ id: "recette-locale" });
    expect(sendContactLead).toHaveBeenCalledOnce();
  });
});
