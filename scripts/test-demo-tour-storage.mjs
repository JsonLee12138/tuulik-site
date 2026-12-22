import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  consumeOnboardingTourReplay,
  getOnboardingTourStatus,
  hasPendingOnboardingTourReplay,
  requestOnboardingTourReplay,
  setOnboardingTourStatus,
} from "../demo/src/lib/onboarding-tour.ts";

function installMockWindow(initial = {}) {
  const map = new Map(Object.entries(initial));
  const events = [];
  const originalWindow = globalThis.window;

  globalThis.window = {
    localStorage: {
      getItem(key) {
        return map.has(key) ? map.get(key) : null;
      },
      setItem(key, value) {
        map.set(key, String(value));
      },
    },
    dispatchEvent(event) {
      events.push(event);
      return true;
    },
  };

  return {
    map,
    events,
    restore() {
      globalThis.window = originalWindow;
    },
  };
}

test("onboarding tour v2 defaults to unseen and persists completed/skipped statuses", () => {
  const env = installMockWindow();
  try {
    assert.equal(getOnboardingTourStatus(), "unseen");
    setOnboardingTourStatus("completed");
    assert.equal(getOnboardingTourStatus(), "completed");
    assert.equal(env.map.get("tuulik.onboardingTour.v2"), "completed");

    setOnboardingTourStatus("skipped");
    assert.equal(getOnboardingTourStatus(), "skipped");
    assert.equal(env.map.get("tuulik.onboardingTour.v2"), "skipped");
  } finally {
    env.restore();
  }
});

test("requestOnboardingTourReplay queues and consumes replay once", () => {
  const env = installMockWindow();
  try {
    assert.equal(hasPendingOnboardingTourReplay(), false);
    assert.equal(consumeOnboardingTourReplay(), false);

    requestOnboardingTourReplay();
    assert.equal(hasPendingOnboardingTourReplay(), true);
    assert.equal(consumeOnboardingTourReplay(), true);
    assert.equal(hasPendingOnboardingTourReplay(), false);
    assert.equal(consumeOnboardingTourReplay(), false);
  } finally {
    env.restore();
  }
});

test("DemoTourBridge delegates tour start to built-in OnboardingTourController v2", () => {
  const bridgeSrc = readFileSync(
    new URL("../demo/src/components/demo/demo-tour-bridge.tsx", import.meta.url),
    "utf8",
  );
  const routerSrc = readFileSync(new URL("../demo/src/demo-router.tsx", import.meta.url), "utf8");

  assert.match(bridgeSrc, /requestOnboardingTourReplay/);
  assert.match(bridgeSrc, /tuulik-demo:set-theme/);
  assert.match(bridgeSrc, /tuulik-demo:set-lang/);
  assert.match(bridgeSrc, /tuulik-demo:start-tour/);
  assert.doesNotMatch(bridgeSrc, /TOUR_COPY|STEP_DEFS|driver\(/);
  assert.match(routerSrc, /OnboardingTourController/);
  assert.match(routerSrc, /GlobalExternalLinkDialogHost/);
  assert.match(routerSrc, /GlobalAppUpdateDialogHost/);
});
