/**
 * Dev mock environment — makes the Mini App modules usable outside Telegram
 * (plain browser, vitest, Storybook-style playgrounds).
 *
 * Adapted from q-mini `src/lib/utils/telegram.ts`, which used
 * `mockTelegramEnv` from `@telegram-apps/sdk`; this version installs a fake
 * `window.Telegram.WebApp` directly so no SDK dependency is needed.
 * A real Telegram environment always wins — the mock never overwrites it.
 */
import { getWebApp, type TelegramEventType, type TelegramMainButton, type TelegramThemeParams, type TelegramUser, type TelegramWebApp } from "./types";

export interface TelegramMockOptions {
  user?: TelegramUser;
  version?: string;
  platform?: string;
  colorScheme?: "light" | "dark";
  themeParams?: TelegramThemeParams;
  startParam?: string;
}

const DEFAULT_USER: TelegramUser = {
  id: 123456789,
  first_name: "Keyvan",
  last_name: "Arasteh",
  username: "keyvanarasteh",
  language_code: "en",
};

const DEFAULT_THEME: TelegramThemeParams = {
  bg_color: "#0f0f10",
  text_color: "#e8e8ec",
  hint_color: "#7a7a8a",
  link_color: "#6c9eff",
  button_color: "#2d6df6",
  button_text_color: "#ffffff",
  secondary_bg_color: "#1a1a1c",
  section_bg_color: "#1a1a1c",
  section_header_text_color: "#7a7a8a",
};

function buildInitDataRaw(user: TelegramUser, startParam?: string): string {
  const sp = new URLSearchParams();
  sp.set("user", JSON.stringify(user));
  sp.set("auth_date", String(Math.floor(Date.now() / 1000)));
  if (startParam) sp.set("start_param", startParam);
  sp.set("hash", "0000000000000000000000000000000000000000000000000000000000000000");
  return sp.toString();
}

let mockInstalled = false;
let previousTelegram: unknown;

const MOCK_BRAND = "__tgstackMock";

function isOurMock(app: unknown): boolean {
  return Boolean(app && (app as { [MOCK_BRAND]?: boolean })[MOCK_BRAND]);
}

class MockEventHub {
  readonly listeners = new Map<TelegramEventType, Set<() => void>>();
  on(event: TelegramEventType, handler: () => void): void {
    let set = this.listeners.get(event);
    if (!set) this.listeners.set(event, (set = new Set()));
    set.add(handler);
  }
  off(event: TelegramEventType, handler: () => void): void {
    this.listeners.get(event)?.delete(handler);
  }
}

/** In-memory CloudStorage for the mock (shared across setup calls). */
const mockStorage = new Map<string, string>();

function mockMainButton(log: (...args: unknown[]) => void, hub: MockEventHub): TelegramMainButton {
  const btn: TelegramMainButton = {
    text: "CONTINUE",
    color: "#2d6df6",
    textColor: "#ffffff",
    isVisible: false,
    isProgressVisible: false,
    isActive: true,
    setText: (text) => {
      btn.text = text;
      log("MainButton.setText", text);
      return btn;
    },
    setParams: (params) => {
      if (params.color !== undefined) btn.color = params.color;
      if (params.text_color !== undefined) btn.textColor = params.text_color;
      log("MainButton.setParams", params);
      return btn;
    },
    show: () => {
      btn.isVisible = true;
      log("MainButton.show");
    },
    hide: () => {
      btn.isVisible = false;
      log("MainButton.hide");
    },
    enable: () => {
      btn.isActive = true;
    },
    disable: () => {
      btn.isActive = false;
    },
    showProgress: (leaveActive) => {
      btn.isProgressVisible = true;
      if (!leaveActive) btn.isActive = false;
    },
    hideProgress: () => {
      btn.isProgressVisible = false;
      btn.isActive = true;
    },
    onClick: (cb) => hub.on("mainButtonClicked", cb),
    offClick: (cb) => hub.off("mainButtonClicked", cb),
  };
  return btn;
}

/**
 * Installs the mock. Returns false when a real Telegram environment was
 * detected (real env wins) or when not in a browser.
 */
export function setupTelegramMock(options: TelegramMockOptions = {}): boolean {
  if (typeof window === "undefined") return false;

  // Identity-based detection: only a WebApp we created counts as mockable,
  // so this is correct even if module state was lost or restored out of order.
  const existingApp = getWebApp();
  if (existingApp && !isOurMock(existingApp)) return false; // real Telegram — never overwrite
  const existing = (window as { Telegram?: unknown }).Telegram;
  if (mockInstalled) removeTelegramMock(); // re-apply with new options
  previousTelegram = existing;

  const user = options.user ?? DEFAULT_USER;
  const themeParams = options.themeParams ?? DEFAULT_THEME;
  const initDataRaw = buildInitDataRaw(user, options.startParam);
  const hub = new MockEventHub();

  const log = (...args: unknown[]) => console.debug("[telegram-client mock]", ...args);

  const fake: TelegramWebApp = {
    initData: initDataRaw,
    initDataUnsafe: { user, auth_date: Math.floor(Date.now() / 1000) },
    version: options.version ?? "8.0",
    platform: options.platform ?? "tdesktop",
    colorScheme: options.colorScheme ?? "dark",
    themeParams,
    viewportHeight: 800,
    viewportStableHeight: 800,
    isExpanded: true,
    isActive: true,
    HapticFeedback: {
      impactOccurred: (style) => (log("haptic.impact", style), {}),
      notificationOccurred: (type) => (log("haptic.notification", type), {}),
      selectionChanged: () => (log("haptic.selection"), {}),
    },
    BackButton: {
      isVisible: false,
      show: () => (log("BackButton.show"), undefined),
      hide: () => (log("BackButton.hide"), undefined),
      onClick: (cb) => hub.on("backButtonClicked", cb),
      offClick: (cb) => hub.off("backButtonClicked", cb),
    },
    MainButton: mockMainButton(log, hub),
    SettingsButton: {
      isVisible: false,
      show: () => (log("SettingsButton.show"), undefined),
      hide: () => (log("SettingsButton.hide"), undefined),
      onClick: (cb) => hub.on("settingsButtonClicked", cb),
      offClick: (cb) => hub.off("settingsButtonClicked", cb),
    },
    CloudStorage: {
      setItem: (key, value, callback) => {
        mockStorage.set(key, value);
        log("CloudStorage.setItem", key);
        callback?.();
      },
      getItem: (key, callback) => callback(undefined, mockStorage.get(key)),
      removeItem: (key, callback) => {
        mockStorage.delete(key);
        log("CloudStorage.removeItem", key);
        callback?.();
      },
      getKeys: (callback) => callback(undefined, [...mockStorage.keys()]),
      removeItems: (keys, callback) => {
        keys.forEach((k) => mockStorage.delete(k));
        callback?.();
      },
    },
    ready: () => log("ready"),
    expand: () => log("expand"),
    close: () => log("close"),
    onEvent: (event, handler) => hub.on(event, handler),
    offEvent: (event, handler) => hub.off(event, handler),
    sendData: (data) => log("sendData", data),
    openLink: (url) => window.open(url, "_blank", "noopener,noreferrer"),
    openTelegramLink: (url) => window.open(url, "_blank", "noopener,noreferrer"),
    showAlert: (message) => log("showAlert", message),
    showConfirm: (message, callback) => callback?.(window.confirm(message)),
    showPopup: (params, callback) => {
      log("showPopup", params);
      callback?.(params.buttons?.[0]?.id ?? "ok");
    },
    setHeaderColor: () => undefined,
    setBackgroundColor: () => undefined,
    enableClosingConfirmation: () => undefined,
    disableClosingConfirmation: () => undefined,
    openInvoice: (url, callback) => {
      log("openInvoice", url);
      callback?.("failed");
    },
    showScanQrPopup: (params) => log("showScanQrPopup", params),
    closeScanQrPopup: () => log("closeScanQrPopup"),
  };

  (fake as TelegramWebApp & { [MOCK_BRAND]?: boolean })[MOCK_BRAND] = true;
  (window as { Telegram?: unknown }).Telegram = { WebApp: fake };
  mockInstalled = true;
  return true;
}

/** Removes the mock and restores whatever `window.Telegram` preceded it. */
export function removeTelegramMock(): void {
  if (typeof window === "undefined") return;
  if (!mockInstalled) return;
  (window as { Telegram?: unknown }).Telegram = previousTelegram;
  previousTelegram = undefined;
  mockInstalled = false;
}
