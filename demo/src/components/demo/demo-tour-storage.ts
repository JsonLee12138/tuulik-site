export const DEMO_TOUR_DONT_REMIND_STORAGE_KEY = "tuulik.demoTourDontRemind";
export const DEMO_TOUR_DONT_REMIND_VALUE = "1";

export type TourStorageLike = Pick<Storage, "getItem" | "setItem">;

function resolveStorage(
  storage?: TourStorageLike | null,
): TourStorageLike | null {
  if (storage !== undefined) {
    return storage;
  }
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function isTourDontRemind(storage?: TourStorageLike | null): boolean {
  const target = resolveStorage(storage);
  if (!target) {
    return false;
  }
  try {
    return (
      target.getItem(DEMO_TOUR_DONT_REMIND_STORAGE_KEY) ===
      DEMO_TOUR_DONT_REMIND_VALUE
    );
  } catch {
    return false;
  }
}

export function shouldAutoStartTour(storage?: TourStorageLike | null): boolean {
  return !isTourDontRemind(storage);
}

export function markTourDontRemind(storage?: TourStorageLike | null): void {
  const target = resolveStorage(storage);
  if (!target) {
    return;
  }
  try {
    target.setItem(
      DEMO_TOUR_DONT_REMIND_STORAGE_KEY,
      DEMO_TOUR_DONT_REMIND_VALUE,
    );
  } catch {
    // Ignore storage write errors (e.g. private mode or quota exceeded).
  }
}
