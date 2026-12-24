import { useCallback, useEffect, useMemo, useState } from "react";
import { QueryClient } from "@tanstack/react-query";
import {
  Outlet,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  useNavigate,
} from "@tanstack/react-router";
import { DemoTourBridge } from "@/components/demo/demo-tour-bridge";
import { AppProviders } from "@/components/providers";
import { SettingsPage } from "@/components/settings/settings-page";
import { parseSettingsTab, type SettingsTab } from "@/components/settings/settings-tabs";
import { GlobalAppUpdateDialogHost } from "@/components/workbench/app-update-dialog";
import { GlobalApprovalDialogHost } from "@/components/workbench/approval-confirm-dialog";
import { GlobalExternalLinkDialogHost } from "@/components/workbench/external-link-confirm-dialog";
import { OnboardingTourController } from "@/components/workbench/onboarding-tour-controller";
import { GlobalReauthorizeDialogHost } from "@/components/workbench/reauthorize-account-dialog";
import { TuulikWorkbench } from "@/components/workbench/tuulik-workbench";
import { NotificationNavigationProvider } from "@/contexts/notification-navigation";
import { useDaemonEvents } from "@/hooks/use-daemon-events";
import { i18n, normalizeSupportedLocale, type SupportedLocale } from "@/lib/i18n";
import { BrowserMockTransport } from "@/services/transport/browser-mock-transport";
import { createLocalizedDemoMockOptions } from "@/services/transport/demo-mock-presets";

function DaemonEventsBridge() {
  useDaemonEvents();
  return null;
}

function resolveInitialLocale(): SupportedLocale {
  if (typeof window === "undefined") {
    return "en";
  }
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param) {
    return normalizeSupportedLocale(param);
  }
  const saved = window.localStorage.getItem("tuulik.locale");
  if (saved && saved !== "system") {
    return normalizeSupportedLocale(saved);
  }
  return "en";
}

function resolveInitialTheme(): "light" | "dark" | "system" {
  if (typeof window === "undefined") {
    return "light";
  }
  const param = new URLSearchParams(window.location.search).get("theme");
  if (param === "dark" || param === "light") {
    return param;
  }
  return "light";
}

function isTourSuppressedFromUrl(): boolean {
  if (typeof window === "undefined") {
    return true;
  }
  return new URLSearchParams(window.location.search).get("notour") === "1";
}

function RootLayout() {
  const [activeLocale, setActiveLocale] = useState<SupportedLocale>(resolveInitialLocale);

  useEffect(() => {
    const handleLanguageChanged = (lng: string) => {
      const normalized = normalizeSupportedLocale(lng);
      setActiveLocale((prev) => (prev === normalized ? prev : normalized));
    };
    i18n.on("languageChanged", handleLanguageChanged);
    return () => {
      i18n.off("languageChanged", handleLanguageChanged);
    };
  }, []);

  const transport = useMemo(
    () => new BrowserMockTransport(createLocalizedDemoMockOptions(activeLocale)),
    [activeLocale],
  );

  const queryClient = useMemo(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
    [activeLocale],
  );

  const handleLocaleChange = useCallback((next: SupportedLocale) => {
    setActiveLocale(next);
  }, []);

  return (
    <AppProviders
      key={activeLocale}
      queryClient={queryClient}
      transport={transport}
      defaultLanguage={activeLocale}
      defaultThemePreference={resolveInitialTheme()}
    >
      <DaemonEventsBridge />
      <NotificationNavigationProvider>
        <Outlet />
        <GlobalApprovalDialogHost />
        <GlobalReauthorizeDialogHost />
        <GlobalExternalLinkDialogHost />
        <GlobalAppUpdateDialogHost />
        <OnboardingTourController autoStartEnabled={!isTourSuppressedFromUrl()} />
        <DemoTourBridge onLocaleChange={handleLocaleChange} />
      </NotificationNavigationProvider>
    </AppProviders>
  );
}

const rootRoute = createRootRoute({
  component: RootLayout,
});

function WorkbenchRoute() {
  const navigate = useNavigate();

  return (
    <TuulikWorkbench
      onNavigateToSettings={(tab: SettingsTab) => {
        void navigate({
          to: "/settings",
          search: { tab },
        });
      }}
    />
  );
}

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: WorkbenchRoute,
});

function SettingsRoute() {
  const { tab } = settingsRoute.useSearch();
  const navigate = useNavigate();

  return (
    <SettingsPage
      activeTab={tab}
      onTabChange={(nextTab) => {
        void navigate({
          to: "/settings",
          search: { tab: nextTab },
          replace: true,
        });
      }}
      onReturnToInbox={() => {
        void navigate({ to: "/" });
      }}
    />
  );
}

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  validateSearch: (search: Record<string, unknown>): { tab: SettingsTab } => ({
    tab: parseSettingsTab(typeof search.tab === "string" ? search.tab : undefined),
  }),
  component: SettingsRoute,
});

function CredentialsRedirectRoute() {
  const navigate = useNavigate();
  void navigate({ to: "/settings", search: { tab: "credentials" }, replace: true });
  return null;
}

const credentialsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings/credentials",
  component: CredentialsRedirectRoute,
});

const routeTree = rootRoute.addChildren([indexRoute, settingsRoute, credentialsRoute]);

export const demoRouter = createRouter({
  routeTree,
  history: createMemoryHistory({
    initialEntries: ["/"],
  }),
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof demoRouter;
  }
}
