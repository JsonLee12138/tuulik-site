import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  DEMO_TOUR_DONT_REMIND_STORAGE_KEY,
  DEMO_TOUR_DONT_REMIND_VALUE,
  isTourDontRemind,
  markTourDontRemind,
  shouldAutoStartTour,
} from "../demo/src/components/demo/demo-tour-storage.ts";

function createMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, String(value));
    },
    snapshot() {
      return Object.fromEntries(map.entries());
    },
  };
}

test("shouldAutoStartTour defaults to true when storage has no preference", () => {
  const storage = createMemoryStorage();
  assert.equal(isTourDontRemind(storage), false);
  assert.equal(shouldAutoStartTour(storage), true);
  assert.deepEqual(storage.snapshot(), {});
});

test("markTourDontRemind persists preference and suppresses future auto-start", () => {
  const storage = createMemoryStorage();
  markTourDontRemind(storage);

  assert.equal(storage.getItem(DEMO_TOUR_DONT_REMIND_STORAGE_KEY), DEMO_TOUR_DONT_REMIND_VALUE);
  assert.equal(isTourDontRemind(storage), true);
  assert.equal(shouldAutoStartTour(storage), false);
});

test("other stored values do not suppress auto-start", () => {
  for (const value of ["0", "skip", "closed", "done", ""]) {
    const storage = createMemoryStorage({
      [DEMO_TOUR_DONT_REMIND_STORAGE_KEY]: value,
    });
    assert.equal(isTourDontRemind(storage), false);
    assert.equal(shouldAutoStartTour(storage), true);
  }
});

test("storage errors fall back safely without throwing", () => {
  const failingStorage = {
    getItem() {
      throw new Error("SecurityError");
    },
    setItem() {
      throw new Error("QuotaExceededError");
    },
  };

  assert.equal(isTourDontRemind(failingStorage), false);
  assert.equal(shouldAutoStartTour(failingStorage), true);
  assert.doesNotThrow(() => markTourDontRemind(failingStorage));
  assert.equal(shouldAutoStartTour(null), true);
});

test("DemoTourBridge wires skip and dont-remind buttons and only caches dont-remind", () => {
  const bridgeSrc = readFileSync(
    new URL("../demo/src/components/demo/demo-tour-bridge.tsx", import.meta.url),
    "utf8",
  );

  assert.match(bridgeSrc, /shouldAutoStartTour/);
  assert.match(bridgeSrc, /tuulik-driver-skip-btn/);
  assert.match(bridgeSrc, /tuulik-driver-dont-remind-btn/);

  const markCalls = bridgeSrc.match(/markTourDontRemind\(/g) ?? [];
  assert.equal(markCalls.length, 1, "only the dont-remind button should persist preference");

  const onDestroyedMatch = bridgeSrc.match(/onDestroyed:\s*\(\)\s*=>\s*\{[\s\S]*?\}/);
  assert.ok(onDestroyedMatch, "onDestroyed hook should exist");
  assert.doesNotMatch(
    onDestroyedMatch[0],
    /markTourDontRemind|localStorage/,
    "closing/finishing/skipping tour must not cache to localStorage",
  );
});
