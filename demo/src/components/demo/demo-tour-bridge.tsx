import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  driver,
  type DriveStep,
  type Driver,
  type PopoverDOM,
} from "driver.js";
import { CompassIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { setAppLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import {
  markTourDontRemind,
  shouldAutoStartTour,
} from "./demo-tour-storage";

interface TourCopy {
  trigger: string;
  next: string;
  prev: string;
  done: string;
  skip: string;
  dontRemind: string;
  steps: Array<{
    title: string;
    description: string;
  }>;
}

const TOUR_COPY: Record<"zh" | "en", TourCopy> = {
  zh: {
    trigger: "开始交互导览",
    next: "下一步",
    prev: "上一步",
    done: "完成探索",
    skip: "跳过",
    dontRemind: "不再提醒",
    steps: [
      {
        title: "所有邮箱，放在一个地方",
        description:
          "Gmail、Outlook、QQ、网易 163、飞书等邮箱都能添加进来，在左侧随时切换，也可以一起看。",
      },
      {
        title: "只有重要的邮件才会响铃",
        description:
          "新邮件会被分成三档：验证码、重要联系人「即时」提醒你；工作动态汇总成「摘要」；广告和订阅「静默」归档，不打扰你。点一下分类试试。",
      },
      {
        title: "安心阅读每一封邮件",
        description:
          "邮件里的追踪图片默认被拦截，对方无法知道你何时打开了邮件；需要时一键显示图片。",
      },
      {
        title: "随手写信",
        description:
          "点这里写新邮件，可以选择用哪个邮箱发送，草稿自动保存在你的电脑上。",
      },
      {
        title: "越用越懂你",
        description:
          "你每次调整分类，Tuulik 都会记住，下次同类邮件自动归好。账号和隐私设置也在这里。",
      },
    ],
  },
  en: {
    trigger: "Interactive Tour",
    next: "Next",
    prev: "Back",
    done: "Finish",
    skip: "Skip",
    dontRemind: "Don't show again",
    steps: [
      {
        title: "All your inboxes in one place",
        description:
          "Add Gmail, Outlook, iCloud, QQ, NetEase 163, Feishu and more. Switch between them on the left, or read them all together.",
      },
      {
        title: "Only important mail rings",
        description:
          "New mail is sorted into three tiers: codes and key contacts ring instantly, work updates wait in a Digest, and promotions are filed away silently. Try clicking a category.",
      },
      {
        title: "Read with peace of mind",
        description:
          "Tracking images are blocked by default, so senders can't tell when you open their mail. Show images with one click when you need them.",
      },
      {
        title: "Write in a click",
        description:
          "Start a new message here, pick which account to send from, and drafts are saved on your computer automatically.",
      },
      {
        title: "Gets smarter as you use it",
        description:
          "Each time you re-sort a message, Tuulik remembers and files similar mail for you next time. Accounts and privacy settings live here too.",
      },
    ],
  },
};

const STEP_DEFS: ReadonlyArray<{
  selector: string;
  side: "left" | "right" | "top" | "bottom";
  align: "start" | "center" | "end";
  advanceOnClick?: boolean;
  stepCopyIndex: number;
}> = [
  {
    selector: '[data-tour="accounts"]',
    side: "right",
    align: "start",
    stepCopyIndex: 0,
  },
  {
    selector: '[data-tour="categories"]',
    side: "right",
    align: "start",
    advanceOnClick: true,
    stepCopyIndex: 1,
  },
  {
    selector: '[data-tour="reading-pane"]',
    side: "left",
    align: "start",
    stepCopyIndex: 2,
  },
  {
    selector: '[data-tour="compose"]',
    side: "right",
    align: "start",
    stepCopyIndex: 3,
  },
  {
    selector: '[data-tour="settings"]',
    side: "right",
    align: "end",
    stepCopyIndex: 4,
  },
];

function isElementVisible(el: Element | null): boolean {
  if (!el) {
    return false;
  }
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

export function DemoTourBridge() {
  const { i18n } = useTranslation();
  const { setPreference } = useTheme();
  const driverRef = useRef<Driver | null>(null);
  const hasAutoStartedRef = useRef(false);
  const [tourActive, setTourActive] = useState(false);

  const isEmbedded = useMemo(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return new URLSearchParams(window.location.search).get("embed") === "1";
  }, []);

  const langKey: "zh" | "en" = i18n.language.startsWith("zh") ? "zh" : "en";
  const copy = TOUR_COPY[langKey];

  const startTour = useCallback(
    (options?: { auto?: boolean }): boolean => {
      const steps: DriveStep[] = STEP_DEFS.filter((item) =>
        isElementVisible(document.querySelector(item.selector)),
      ).map((item) => {
        const text = copy.steps[item.stepCopyIndex]!;
        return {
          element: item.selector,
          disableActiveInteraction: false,
          advanceOn: item.advanceOnClick ? "click" : undefined,
          popover: {
            title: text.title,
            description: text.description,
            side: item.side,
            align: item.align,
            popoverClass: "tuulik-driver-popover",
          },
        };
      });

      if (steps.length === 0) {
        return false;
      }

      driverRef.current?.destroy();

      const suppressPageScroll = Boolean(options?.auto && isEmbedded);

      const instance = driver({
        showProgress: true,
        allowClose: true,
        animate: true,
        smoothScroll: !suppressPageScroll,
        ...(suppressPageScroll
          ? { focus: "none" as const, scrollIntoView: false }
          : {}),
        stagePadding: 6,
        stageRadius: 10,
        overlayOpacity: 0.48,
        nextBtnText: copy.next,
        prevBtnText: copy.prev,
        doneBtnText: copy.done,
        popoverClass: "tuulik-driver-popover",
        steps,
        onPopoverRender: (popover: PopoverDOM, opts) => {
          popover.wrapper
            .querySelectorAll(".tuulik-driver-secondary-actions")
            .forEach((node) => node.remove());

          const actions = document.createElement("div");
          actions.className = "tuulik-driver-secondary-actions";

          const dontRemindBtn = document.createElement("button");
          dontRemindBtn.type = "button";
          dontRemindBtn.className = "tuulik-driver-dont-remind-btn";
          dontRemindBtn.dataset.tourAction = "dont-remind";
          dontRemindBtn.textContent = copy.dontRemind;
          dontRemindBtn.addEventListener("click", () => {
            markTourDontRemind();
            opts.driver.destroy();
          });

          const skipBtn = document.createElement("button");
          skipBtn.type = "button";
          skipBtn.className = "tuulik-driver-skip-btn";
          skipBtn.dataset.tourAction = "skip";
          skipBtn.textContent = copy.skip;
          skipBtn.addEventListener("click", () => {
            opts.driver.destroy();
          });

          actions.append(dontRemindBtn, skipBtn);
          popover.wrapper.append(actions);
        },
        onDestroyed: () => {
          setTourActive(false);
          if (window.parent !== window) {
            window.parent.postMessage({ type: "tuulik-demo:tour-ended" }, "*");
          }
        },
      });

      driverRef.current = instance;
      setTourActive(true);
      instance.drive();
      return true;
    },
    [copy, isEmbedded],
  );

  const startTourRef = useRef(startTour);
  useEffect(() => {
    startTourRef.current = startTour;
  }, [startTour]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const payload = event.data as { type?: string; theme?: string; lang?: string } | null;
      if (!payload || typeof payload !== "object" || !payload.type) {
        return;
      }
      if (payload.type === "tuulik-demo:set-theme") {
        if (payload.theme === "dark" || payload.theme === "light") {
          setPreference(payload.theme);
        }
      } else if (payload.type === "tuulik-demo:set-lang") {
        if (payload.lang === "en") {
          setAppLanguage("en");
        } else if (payload.lang === "zh" || payload.lang === "zh-CN") {
          setAppLanguage("zh-CN");
        }
      } else if (payload.type === "tuulik-demo:start-tour") {
        startTourRef.current({ auto: false });
      } else if (payload.type === "tuulik-demo:stop-tour") {
        driverRef.current?.destroy();
      }
    };

    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
      driverRef.current?.destroy();
    };
  }, [setPreference]);

  const suppressAutoTour = useMemo(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return new URLSearchParams(window.location.search).get("notour") === "1";
  }, []);

  useEffect(() => {
    if (suppressAutoTour || hasAutoStartedRef.current || !shouldAutoStartTour()) {
      return;
    }

    let cancelled = false;
    let pollTimer: number | undefined;
    let settleTimer: number | undefined;
    let attempts = 0;
    const maxAttempts = 50;

    const tryScheduleStart = () => {
      if (cancelled || hasAutoStartedRef.current || !shouldAutoStartTour()) {
        return;
      }

      const hasVisibleTarget =
        window.innerWidth > 0 &&
        window.innerHeight > 0 &&
        STEP_DEFS.some((item) =>
          isElementVisible(document.querySelector(item.selector)),
        );

      if (!hasVisibleTarget) {
        if (attempts < maxAttempts) {
          attempts += 1;
          pollTimer = window.setTimeout(tryScheduleStart, 100);
        }
        return;
      }

      settleTimer = window.setTimeout(() => {
        if (
          cancelled ||
          hasAutoStartedRef.current ||
          !shouldAutoStartTour() ||
          driverRef.current?.isActive()
        ) {
          return;
        }
        const started = startTourRef.current({ auto: true });
        if (started) {
          hasAutoStartedRef.current = true;
        }
      }, 300);
    };

    const onWindowLoad = () => {
      tryScheduleStart();
    };

    if (document.readyState === "complete") {
      tryScheduleStart();
    } else {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", onWindowLoad);
      if (pollTimer !== undefined) {
        window.clearTimeout(pollTimer);
      }
      if (settleTimer !== undefined) {
        window.clearTimeout(settleTimer);
      }
    };
  }, [suppressAutoTour]);

  if (isEmbedded || tourActive) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => startTour({ auto: false })}
      className="fixed right-4 bottom-8 z-40 inline-flex items-center gap-2 rounded-full border border-border bg-primary px-4 py-2 text-xs font-medium text-primary-foreground shadow-lg transition-transform hover:scale-[1.02] cursor-pointer"
    >
      <CompassIcon className="size-3.5" aria-hidden="true" />
      <span>{copy.trigger}</span>
    </button>
  );
}
