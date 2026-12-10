import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { driver, type DriveStep, type Driver } from "driver.js";
import { CompassIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { setAppLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

interface TourCopy {
  trigger: string;
  next: string;
  prev: string;
  done: string;
  steps: Array<{
    title: string;
    description: string;
    instruction?: string;
  }>;
}

const TOUR_COPY: Record<"zh" | "en", TourCopy> = {
  zh: {
    trigger: "开始交互导览",
    next: "下一步",
    prev: "上一步",
    done: "完成探索",
    steps: [
      {
        title: "多账号统一目录（零云端中转）",
        description:
          "Gmail OAuth2、飞书、网易 163（自动 RFC 2971 IMAP ID）与 QQ 邮箱并存同一侧栏，所有同步和本地密钥均由纯 Rust 守护进程直连本机保存。",
        instruction: "支持点击任意文件夹或展开单个账号",
      },
      {
        title: "风铃智能分类：只在重要时响起",
        description:
          "收件按 Instant（即时提醒）、Digest（定时汇总）与 Silent（静音归档）自动分级。日常纠偏会自动蒸馏为 0 Token 的 L0 本地规则。",
        instruction: "试着点击上方任一分类（如「验证码与安全告警」）以继续 →",
      },
      {
        title: "虚拟滚动高速收件列表",
        description:
          "基于本地 SQLite + FTS5 全文检索索引，数万封邮件依然保持毫秒级筛选与丝滑滚动。",
      },
      {
        title: "隔离沙箱阅读窗 & 外链拦截",
        description:
          "每封 HTML 邮件均在隔离沙箱中渲染，默认拦截远程追踪像素与图片；附带单封释放开关、快速回复与本地纠偏。",
      },
      {
        title: "Lexical 富文本写信器",
        description:
          "点击即可呼出富文本写信弹窗，支持 Markdown 快捷键、发件账号切换与本地草稿保存。",
      },
      {
        title: "一键 AI 分类与隐私中心",
        description:
          "按需运行 L1 本地 ONNX（Laya）或自配 L2 大模型，并在设置页查看单根 AES-256-GCM 凭据库、规则蒸馏与 L1-L3 MCP 审批记录。",
      },
    ],
  },
  en: {
    trigger: "Interactive Tour",
    next: "Next",
    prev: "Back",
    done: "Finish",
    steps: [
      {
        title: "Multi-Account Local Mailboxes",
        description:
          "Gmail OAuth2, Feishu, NetEase 163 (RFC 2971 IMAP ID), and QQ Mail live side by side — synced directly by the local Rust daemon with zero cloud proxy.",
        instruction: "You can expand any folder or switch accounts anytime",
      },
      {
        title: "Wind-Chime Priority Categories",
        description:
          "Incoming mail is routed into Instant alerts, Digest summaries, or Silent archives. Your corrections distill automatically into zero-token L0 local rules.",
        instruction: "Click any category in the highlighted list to advance →",
      },
      {
        title: "Virtualized SQLite + FTS5 Mail List",
        description:
          "Backed by local SQLite FTS5 indexing, tens of thousands of messages filter and scroll effortlessly offline.",
      },
      {
        title: "Sandboxed Reader & Tracker Shield",
        description:
          "HTML mail renders in an isolated sandbox with remote tracking pixels blocked by default, plus per-message image reveal and quick reply.",
      },
      {
        title: "Lexical Rich Composer",
        description:
          "Compose with Markdown shortcuts, switch sender accounts seamlessly, and save local drafts immediately.",
      },
      {
        title: "Batch AI Triage & Local Vault Settings",
        description:
          "Run on-device Laya ONNX triage or inspect your AES-256-GCM credential vault, rule distillation history, and L1–L3 MCP permissions in Settings.",
      },
    ],
  },
};

export function DemoTourBridge() {
  const { i18n } = useTranslation();
  const { setPreference } = useTheme();
  const driverRef = useRef<Driver | null>(null);
  const [tourActive, setTourActive] = useState(false);

  const isEmbedded = useMemo(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return new URLSearchParams(window.location.search).get("embed") === "1";
  }, []);

  const langKey: "zh" | "en" = i18n.language.startsWith("zh") ? "zh" : "en";
  const copy = TOUR_COPY[langKey];

  const startTour = useCallback(() => {
    driverRef.current?.destroy();

    const stepDefs: Array<{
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
        selector: '[data-tour="message-list"]',
        side: "right",
        align: "start",
        stepCopyIndex: 2,
      },
      {
        selector: '[data-tour="reading-pane"]',
        side: "left",
        align: "start",
        stepCopyIndex: 3,
      },
      {
        selector: '[data-tour="compose"]',
        side: "right",
        align: "start",
        stepCopyIndex: 4,
      },
      {
        selector: '[data-tour="settings"]',
        side: "right",
        align: "end",
        stepCopyIndex: 5,
      },
    ];

    const steps: DriveStep[] = stepDefs
      .filter((item) => Boolean(document.querySelector(item.selector)))
      .map((item) => {
        const text = copy.steps[item.stepCopyIndex]!;
        return {
          element: item.selector,
          disableActiveInteraction: false,
          advanceOn: item.advanceOnClick ? "click" : undefined,
          popover: {
            title: text.title,
            description: text.description,
            instruction: text.instruction,
            side: item.side,
            align: item.align,
            popoverClass: "tuulik-driver-popover",
          },
        };
      });

    if (steps.length === 0) {
      return;
    }

    const instance = driver({
      showProgress: true,
      allowClose: true,
      animate: true,
      smoothScroll: true,
      stagePadding: 6,
      stageRadius: 10,
      overlayOpacity: 0.48,
      nextBtnText: copy.next,
      prevBtnText: copy.prev,
      doneBtnText: copy.done,
      popoverClass: "tuulik-driver-popover",
      steps,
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
  }, [copy]);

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
        startTour();
      } else if (payload.type === "tuulik-demo:stop-tour") {
        driverRef.current?.destroy();
      }
    };

    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
      driverRef.current?.destroy();
    };
  }, [setPreference, startTour]);

  if (isEmbedded || tourActive) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={startTour}
      className="fixed right-4 bottom-8 z-40 inline-flex items-center gap-2 rounded-full border border-border bg-primary px-4 py-2 text-xs font-medium text-primary-foreground shadow-lg transition-transform hover:scale-[1.02] cursor-pointer"
    >
      <CompassIcon className="size-3.5" aria-hidden="true" />
      <span>{copy.trigger}</span>
    </button>
  );
}
