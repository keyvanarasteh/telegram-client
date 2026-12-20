/**
 * @tgstack/telegram-client — Telegram Mini App client core (browser).
 *
 * Raw-source package: consumers compile these files (no build step).
 * All modules read `window.Telegram.WebApp` lazily — SSR/node-safe imports.
 *
 * Modules (subpath imports):
 * - `@tgstack/telegram-client`          this barrel (plain-TS modules only)
 * - `@tgstack/telegram-client/types`    minimal WebApp typings + getWebApp()
 * - `@tgstack/telegram-client/version`  version gating (isVersionSupported, isInTelegram…)
 * - `@tgstack/telegram-client/alerts`   safe showAlert/showConfirm/showPopup + haptic
 * - `@tgstack/telegram-client/chrome`    header/background/bottom-bar color bootstrap
 * - `@tgstack/telegram-client/viewport` safe-area/viewport CSS vars
 * - `@tgstack/telegram-client/init-data` SPA initData recovery
 * - `@tgstack/telegram-client/mock`     dev mock environment (browser)
 * - `@tgstack/telegram-client/theme`    themeParams → --tg-theme-* CSS vars
 * - `@tgstack/telegram-client/login-widget` Login Widget Svelte action
 *                                       (callback + data-auth-url modes)
 * - `@tgstack/telegram-client/webapp`   Svelte 5 runes store (`tg`) — needs Svelte 5,
 *                                       not in the barrel to keep plain-tsc runs clean
 *
 * Ported from: KadenWood/TelegramMiniApp config.ts (version gating, alerts),
 * yashar pro-panel src/lib/telegram/* (viewport, init-data, runes store),
 * q-mini (mock, theme binding) — all rewritten without SDK dependencies.
 */
export const NAME = "@tgstack/telegram-client";
export const VERSION = "0.1.0";

export * from "./types";
export * from "./version";
export * from "./alerts";
export * from "./chrome";
export * from "./viewport";
export * from "./init-data";
export * from "./mock";
export * from "./theme";
export * from "./login-widget";
