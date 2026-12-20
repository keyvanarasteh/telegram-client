/**
 * Svelte 5 runes store wrapping `window.Telegram.WebApp`.
 *
 * Ported from yashar pro-panel `src/lib/telegram/webapp.svelte.ts`, rewritten
 * without `@twa-dev/sdk`: the original had to dynamic-import the SDK because
 * it touches `window` at module scope. Our modules read the WebApp lazily, so
 * static imports are safe here. Runes require Svelte 5 compilation of this
 * `.svelte.ts` file (Vite/SvelteKit + @sveltejs/vite-plugin-svelte do this).
 *
 * Exposes the `tg` store: readiness, user, platform, color scheme, viewport
 * CSS vars, back-button with an overlay stack, safe openLink, haptics.
 * Consume via subpath import `@tgstack/telegram-client/webapp`.
 */
import { haptic } from "./alerts";
import { persistTelegramHash, readTelegramInitData } from "./init-data";
import { applyChromeColors } from "./chrome";
import { applyViewportVars, clearViewportVars, viewportCssVars } from "./viewport";
import { getWebApp, type TelegramUser, type TelegramWebApp } from "./types";
import { isMethodSupported } from "./version";

type TelegramClientUser = TelegramUser;

let inTelegram = $state(false);
let user = $state<TelegramClientUser | undefined>(undefined);
let platform = $state("");
let colorScheme = $state<"light" | "dark">("light");
let isReady = $state(false);
let expanded = $state(false);

let webApp: TelegramWebApp | undefined;

let backSeq = 0;
let overlayLayers = $state<{ id: number; fn: () => void }[]>([]);
const overlayBack = $derived(overlayLayers.at(-1)?.fn ?? null);

function publishViewport(app: TelegramWebApp) {
  applyViewportVars(
    document.documentElement,
    viewportCssVars({
      viewportStableHeight: app.viewportStableHeight,
      safeArea: app.safeAreaInset,
      contentSafeArea: app.contentSafeAreaInset,
    })
  );
}

function init() {
  if (typeof window === "undefined" || isReady) return;

  persistTelegramHash();

  const app = getWebApp();
  const hasLaunchData = readTelegramInitData().length > 0 || Boolean(app?.initData);
  inTelegram = hasLaunchData;
  if (!inTelegram) {
    clearViewportVars(document.documentElement);
    delete document.documentElement.dataset.tg;
    isReady = true;
    return;
  }

  app?.ready();
  app?.expand();
  if (app && isMethodSupported("enableClosingConfirmation")) {
    try {
      app.enableClosingConfirmation();
    } catch {
      /* unsupported client build */
    }
  }

  applyChromeColors(app);

  webApp = app;
  user = app?.initDataUnsafe?.user;
  platform = app?.platform ?? "";
  colorScheme = app?.colorScheme ?? "light";
  document.documentElement.dataset.tg = "1";
  if (app) publishViewport(app);

  app?.onEvent("themeChanged", () => {
    if (app) colorScheme = app.colorScheme;
  });
  const onChrome = () => {
    if (!app) return;
    publishViewport(app);
    expanded = !!app.isExpanded;
  };
  expanded = !!app?.isExpanded;
  app?.onEvent("viewportChanged", onChrome);
  app?.onEvent("safeAreaChanged", onChrome);
  app?.onEvent("contentSafeAreaChanged", onChrome);

  isReady = true;
}

function showBackButton(onClick: () => void) {
  const app = webApp;
  if (!app?.BackButton) return;
  app.BackButton.onClick(onClick);
  app.BackButton.show();
}

function hideBackButton() {
  webApp?.BackButton?.hide();
}

function pushOverlayBack(fn: () => void): number {
  const id = ++backSeq;
  overlayLayers = [...overlayLayers, { id, fn }];
  return id;
}

function popOverlayBack(id: number) {
  overlayLayers = overlayLayers.filter((layer) => layer.id !== id);
}

export const tg = {
  get inTelegram() {
    return inTelegram;
  },
  get user() {
    return user;
  },
  get platform() {
    return platform;
  },
  get colorScheme() {
    return colorScheme;
  },
  get isReady() {
    return isReady;
  },
  /** Fullscreen-less expand flag (8.0's isFullscreen is separate). */
  get isExpanded() {
    return expanded;
  },
  get overlayBack() {
    return overlayBack;
  },
  init,
  showBackButton,
  hideBackButton,
  pushOverlayBack,
  popOverlayBack,
  openLink: (url: string) => {
    if (webApp) {
      try {
        webApp.openLink(url);
        return;
      } catch {
        /* fall through to window.open */
      }
    }
    if (typeof window !== "undefined") window.open(url, "_blank", "noopener,noreferrer");
  },
  haptic: {
    selection: () => haptic.selection(),
    impact: (style?: "light" | "medium" | "heavy" | "rigid" | "soft") => haptic.impact(style),
    notification: (type: "error" | "success" | "warning") => haptic.notification(type),
  },
};
