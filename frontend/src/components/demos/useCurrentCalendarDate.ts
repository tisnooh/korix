import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const beforeHydration = () => undefined;

export function currentCalendarDate(timeZone?: string) {
  return new Date().toLocaleDateString("sv-SE", { timeZone });
}

export function useCurrentCalendarDate(timeZone?: string) {
  return useSyncExternalStore(subscribe, () => currentCalendarDate(timeZone), beforeHydration);
}
