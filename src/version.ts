/**
 * Client-runtime version gating.
 *
 * Ported from KadenWood/TelegramMiniApp `src/telegram/config.ts`, rewritten
 * against plain `window.Telegram.WebApp` (no `@twa-dev/sdk`). Reads the
 * WebApp lazily so the module is safe to import in SSR/node.
 */
import { getWebApp } from "./types";

/** Minimum Bot API client version for each gated method. */
const VERSION_REQUIREMENTS = {
  showAlert: "6.2",
  showConfirm: "6.2",
  showPopup: "6.2",
  enableClosingConfirmation: "6.2",
  setHeaderColor: "6.1",
  setBackgroundColor: "6.1",
  setBottomBarColor: "6.9",
  requestWriteAccess: "6.9",
  requestContact: "6.9",
  openTelegramLink: "6.1",
  openLink: "6.1",
  openInvoice: "6.1",
  hapticFeedback: "6.1",
  cloudStorage: "6.9",
  biometricManager: "7.2",
  // Telegram-hooks gating additions
  themeParams: "6.1",
  backButton: "6.1",
  mainButton: "6.1",
  showScanQrPopup: "6.4",
  settingsButton: "7.10",
  requestFullscreen: "8.0",
  accelerometer: "8.0",
  gyroscope: "8.0",
} as const;

export type VersionGatedMethod = keyof typeof VERSION_REQUIREMENTS;

/** Current client version, or "6.0" when Telegram is absent (conservative floor). */
export function currentVersion(): string {
  return getWebApp()?.version || "6.0";
}

/**
 * Compare version strings (e.g. "6.1" vs "6.2").
 * Returns true when current >= required.
 */
export function isVersionSupported(required: string): boolean {
  const current = currentVersion();

  const [currentMajor = 0, currentMinor = 0] = current.split(".").map(Number);
  const [requiredMajor = 0, requiredMinor = 0] = required.split(".").map(Number);

  if (currentMajor > requiredMajor) return true;
  if (currentMajor < requiredMajor) return false;
  return currentMinor >= requiredMinor;
}

/** Check whether the current client supports a specific gated method. */
export function isMethodSupported(method: VersionGatedMethod): boolean {
  return isVersionSupported(VERSION_REQUIREMENTS[method]);
}

/** True when the WebApp exposes non-empty initData (i.e. launched by Telegram). */
export function isInTelegram(): boolean {
  const initData = getWebApp()?.initData;
  return typeof initData === "string" && initData.length > 0;
}
