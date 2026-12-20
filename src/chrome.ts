/**
 * Chrome color bootstrap — the one piece of TelegramMiniApp's `initTelegram()`
 * the store didn't cover: paint the header/background (6.1) and bottom bar
 * (6.9) from themeParams so the app chrome blends with the Mini App before
 * CSS loads. Falls back to white like the source; every call is gated and
 * try/caught so unsupported clients no-op.
 */
import { getWebApp, type TelegramWebApp } from "./types";
import { isMethodSupported } from "./version";

const DEFAULT_BG = "#ffffff";

export function chromeColors(themeParams?: TelegramWebApp["themeParams"]): { header: string; background: string; bottomBar: string } {
  const bg = themeParams?.bg_color || DEFAULT_BG;
  return { header: bg, background: bg, bottomBar: bg };
}

/** Applies header/background/bottom-bar colors. Returns true when anything was set. */
export function applyChromeColors(app: TelegramWebApp = getWebApp() as TelegramWebApp): boolean {
  if (!app) return false;
  const { header, background, bottomBar } = chromeColors(app.themeParams);
  let applied = false;
  if (isMethodSupported("setHeaderColor")) {
    try {
      app.setHeaderColor(header);
      applied = true;
    } catch {
      /* unsupported client build */
    }
  }
  if (isMethodSupported("setBackgroundColor")) {
    try {
      app.setBackgroundColor(background);
      applied = true;
    } catch {
      /* unsupported client build */
    }
  }
  if (isMethodSupported("setBottomBarColor")) {
    try {
      app.setBottomBarColor?.(bottomBar);
      applied = true;
    } catch {
      /* unsupported client build */
    }
  }
  return applied;
}
