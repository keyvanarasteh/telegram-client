/**
 * Telegram theme params → CSS variables.
 *
 * Dependency-free replacement for q-mini's `bindThemeParamsCssVars()` from
 * `@telegram-apps/sdk`: maps `WebApp.themeParams` colors onto
 * `--tg-theme-*` custom properties and keeps them fresh on `themeChanged`.
 */
import { getWebApp, type TelegramThemeParams } from "./types";

const PARAM_TO_VAR: Record<keyof TelegramThemeParams, string> = {
  bg_color: "--tg-theme-bg-color",
  text_color: "--tg-theme-text-color",
  hint_color: "--tg-theme-hint-color",
  link_color: "--tg-theme-link-color",
  button_color: "--tg-theme-button-color",
  button_text_color: "--tg-theme-button-text-color",
  secondary_bg_color: "--tg-theme-secondary-bg-color",
  header_bg_color: "--tg-theme-header-bg-color",
  bottom_bar_bg_color: "--tg-theme-bottom-bar-bg-color",
  accent_text_color: "--tg-theme-accent-text-color",
  section_bg_color: "--tg-theme-section-bg-color",
  section_header_text_color: "--tg-theme-section-header-text-color",
  section_separator_color: "--tg-theme-section-separator-color",
  subtitle_text_color: "--tg-theme-subtitle-text-color",
  destructive_text_color: "--tg-theme-destructive-text-color",
};

/** Pure mapping of theme params to CSS custom properties (defined values only). */
export function themeCssVars(params: TelegramThemeParams = {}): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [param, cssVar] of Object.entries(PARAM_TO_VAR)) {
    const value = params[param as keyof TelegramThemeParams];
    if (typeof value === "string" && value.length > 0) out[cssVar] = value;
  }
  return out;
}

/**
 * Applies theme CSS vars to `el` (default: documentElement) and re-applies on
 * `themeChanged`. Returns an unbind function. No-ops (returns a noop) outside
 * Telegram / without a DOM.
 */
export function bindThemeParamsCssVars(el?: HTMLElement): () => void {
  if (typeof document === "undefined") return () => {};
  const target = el ?? document.documentElement;
  const app = getWebApp();
  if (!app) return () => {};

  const apply = () => {
    for (const [name, value] of Object.entries(themeCssVars(app.themeParams))) {
      target.style.setProperty(name, value);
    }
  };
  apply();
  const onTheme = () => apply();
  app.onEvent("themeChanged", onTheme);
  return () => {
    app.offEvent("themeChanged", onTheme);
  };
}
