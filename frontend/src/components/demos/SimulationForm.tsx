"use client";

import { useSyncExternalStore, type ComponentProps } from "react";

const subscribe = () => () => {};

// A native form without an active handler would submit its fields in the URL.
type Props = Pick<ComponentProps<"form">, "className" | "children" | "hidden"> & {
  onSubmit: NonNullable<ComponentProps<"form">["onSubmit"]>;
};

export function SimulationForm({ children, onSubmit, ...props }: Props) {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  return (
    <form {...props} autoComplete="off" inert={!ready} onSubmit={event => {
      event.preventDefault();
      onSubmit(event);
    }}>
      <fieldset disabled={!ready} style={{ display: "contents" }}>
        {children}
      </fieldset>
    </form>
  );
}
