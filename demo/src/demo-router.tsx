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
import {
  parseSettingsTab,
  type SettingsTab,
} from "@/components/settings/settings-tabs";
import { GlobalAppUpdateDialogHost } from "@/components/workbench/app-update-dialog";
import { GlobalApprovalDialogHost } from "@/components/workbench/approval-confirm-dialog";
import { GlobalExternalLinkDialogHost } from "@/components/workbench/external-link-confirm-dialog";
import { OnboardingTourController } from "@/components/workbench/onboarding-tour-controller";
import { GlobalReauthorizeDialogHost } from "@/components/workbench/reauthorize-account-dialog";
import { TuulikWorkbench } from "@/components/workbench/tuulik-workbench";
import { NotificationNavigationProvider } from "@/contexts/notification-navigation";
import { useDaemonEvents } from "@/hooks/use-daemon-events";

function DaemonEventsBridge() {
  useDaemonEvents();
  return null;
}

function resolveInitialLocale(): "zh-CN" | "en" {
  if (typeof window === "undefined") {
    return "zh-CN";
  }
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "en") {
    return "en";
  }
  if (param === "zh" || param === "zh-CN") {
    return "zh-CN";
  }
  return window.localStorage.getItem("tuulik.locale") === "en" ? "en" : "zh-CN";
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
  return (
    <AppProviders
      defaultLanguage={resolveInitialLocale()}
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
        <DemoTourBridge />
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

const routeTree = rootRoute.addChildren([
  indexRoute,
  settingsRoute,
  credentialsRoute,
]);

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
