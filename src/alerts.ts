/**
 * Safe dialog + haptic helpers with browser fallbacks.
 *
 * Ported from KadenWood/TelegramMiniApp `src/telegram/config.ts`, rewritten
 * against plain `window.Telegram.WebApp`. Every helper no-ops (or falls back)
 * outside Telegram and never throws.
 */
import { getWebApp, type HapticImpactStyle, type HapticNotificationType, type TelegramPopupParams } from "./types";
import { isInTelegram, isMethodSupported } from "./version";

/** Safe showAlert — falls back to browser alert. */
export function showAlert(message: string): void {
  const app = getWebApp();
  if (app?.showAlert && isMethodSupported("showAlert") && isInTelegram()) {
    try {
      app.showAlert(message);
      return;
    } catch {
      /* fall through to browser fallback */
    }
  }
  if (typeof window !== "undefined") window.alert(message);
}

/** Safe showConfirm — falls back to browser confirm. */
export function showConfirm(message: string, callback?: (confirmed: boolean) => void): void {
  const app = getWebApp();
  if (app?.showConfirm && isMethodSupported("showConfirm") && isInTelegram()) {
    try {
      app.showConfirm(message, callback);
      return;
    } catch {
      /* fall through to browser fallback */
    }
  }
  if (typeof window !== "undefined") {
    const result = window.confirm(message);
    callback?.(result);
  } else {
    callback?.(false);
  }
}

/** Safe showPopup — falls back to a browser alert for simple cases. */
export function showPopup(
  params: TelegramPopupParams,
  callback?: (buttonId?: string) => void
): void {
  const app = getWebApp();
  if (app?.showPopup && isMethodSupported("showPopup") && isInTelegram()) {
    try {
      app.showPopup(params, callback);
      return;
    } catch {
      /* fall through to browser fallback */
    }
  }
  const fullMessage = params.title ? `${params.title}\n\n${params.message}` : params.message;
  showAlert(fullMessage);
  callback?.("ok");
}

/** Safe haptic feedback — no-ops when unsupported or outside Telegram. */
export const haptic = {
  impact: (style: HapticImpactStyle = "light"): void => {
    try {
      getWebApp()?.HapticFeedback?.impactOccurred(style);
    } catch {
      /* unsupported */
    }
  },
  notification: (type: HapticNotificationType): void => {
    try {
      getWebApp()?.HapticFeedback?.notificationOccurred(type);
    } catch {
      /* unsupported */
    }
  },
  selection: (): void => {
    try {
      getWebApp()?.HapticFeedback?.selectionChanged();
    } catch {
      /* unsupported */
    }
  },
};
