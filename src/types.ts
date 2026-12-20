/**
 * Minimal, dependency-free typings for `window.Telegram.WebApp`.
 *
 * Replaces `@twa-dev/sdk` (frozen/legacy) and `@telegram-apps/sdk` (optional
 * heavier alternative). Only the surface this package and the tgstack hooks
 * consume is typed; unknown fields stay untouched since we never wrap the
 * real object.
 */

export interface TelegramUser {
  id: number;
  is_bot?: boolean;
  first_name?: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
  photo_url?: string;
}

export interface TelegramThemeParams {
  bg_color?: string;
  text_color?: string;
  hint_color?: string;
  link_color?: string;
  button_color?: string;
  button_text_color?: string;
  secondary_bg_color?: string;
  header_bg_color?: string;
  bottom_bar_bg_color?: string;
  accent_text_color?: string;
  section_bg_color?: string;
  section_header_text_color?: string;
  section_separator_color?: string;
  subtitle_text_color?: string;
  destructive_text_color?: string;
}

export interface TelegramInsets {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
}

export interface TelegramBackButton {
  isVisible: boolean;
  show(): void;
  hide(): void;
  onClick(cb: () => void): void;
  offClick(cb: () => void): void;
}

export interface TelegramMainButton {
  text: string;
  color: string;
  textColor: string;
  isVisible: boolean;
  isProgressVisible: boolean;
  isActive: boolean;
  setText(text: string): TelegramMainButton;
  setParams(params: { color?: string; text_color?: string }): TelegramMainButton;
  show(): void;
  hide(): void;
  enable(): void;
  disable(): void;
  showProgress(leaveActive?: boolean): void;
  hideProgress(): void;
  onClick(cb: () => void): void;
  offClick(cb: () => void): void;
}

export interface TelegramSettingsButton {
  isVisible: boolean;
  show(): void;
  hide(): void;
  onClick(cb: () => void): void;
  offClick(cb: () => void): void;
}

export type HapticImpactStyle = "light" | "medium" | "heavy" | "rigid" | "soft";
export type HapticNotificationType = "error" | "success" | "warning";

export interface TelegramHaptic {
  impactOccurred(style: HapticImpactStyle): unknown;
  notificationOccurred(type: HapticNotificationType): unknown;
  selectionChanged(): unknown;
}

export interface TelegramPopupButton {
  id?: string;
  type?: "default" | "ok" | "close" | "cancel" | "destructive";
  text?: string;
}

export interface TelegramPopupParams {
  title?: string;
  message: string;
  buttons?: TelegramPopupButton[];
}

export type InvoiceStatus = "paid" | "cancelled" | "failed";

/**
 * Telegram's CloudStorage callbacks receive an error that is a string in the
 * wild (despite typings claiming `Error`), so consumers normalize `unknown`.
 */
export type CloudStorageError = unknown;

export interface TelegramCloudStorage {
  setItem(key: string, value: string, callback?: (error?: CloudStorageError) => void): void;
  getItem(key: string, callback: (error: CloudStorageError, value?: string) => void): void;
  removeItem(key: string, callback?: (error?: CloudStorageError) => void): void;
  /** Since 7.2 — key list may be truncated by the client. */
  getKeys?(callback: (error: CloudStorageError, keys?: string[]) => void): void;
  /** Since 7.2. */
  removeItems?(keys: string[], callback?: (error?: CloudStorageError) => void): void;
}

/**
 * BiometricManager surface per the official docs. Telegram's webapp.js
 * accepts the callback either as the first argument or after `params`,
 * hence the `paramsOrCallback` overloads.
 */
export interface TelegramBiometric {
  isInited: boolean;
  isBiometricAvailable: boolean;
  biometricType: "finger" | "face" | "unknown";
  isAccessRequested: boolean;
  isAccessGranted: boolean;
  isBiometricTokenSaved: boolean;
  deviceId: string;
  init(paramsOrCallback?: { reason?: string } | (() => void), callback?: () => void): void;
  requestAccess(
    paramsOrCallback?: { reason?: string } | ((granted: boolean) => void),
    callback?: (granted: boolean) => void
  ): void;
  authenticate(
    paramsOrCallback?: { reason?: string } | ((success: boolean, token?: string) => void),
    callback?: (success: boolean, token?: string) => void
  ): void;
  updateBiometricToken(
    tokenOrCallback?: string | ((updated: boolean) => void),
    callback?: (updated: boolean) => void
  ): void;
  openSettings(): void;
}

/** Accelerometer / Gyroscope object (Bot API 8.0+). */
export interface TelegramInertialSensor {
  x: number;
  y: number;
  z: number;
  isStarted: boolean;
  start(
    paramsOrCallback?: { refresh_rate?: number } | ((success: boolean) => void),
    callback?: (success: boolean) => void
  ): void;
  stop(callback?: (success: boolean) => void): void;
}

export type TelegramEventType =
  | "themeChanged"
  | "viewportChanged"
  | "safeAreaChanged"
  | "contentSafeAreaChanged"
  | "backButtonClicked"
  | "mainButtonClicked"
  | "settingsButtonClicked"
  | "invoiceFailed"
  | "invoicePaid"
  | "qrTextReceived"
  | "qrTextPostReceived"
  | "fullscreenChanged"
  | "accelerometerChanged"
  | "gyroscopeChanged"
  | "biometricManagerChanged"
  | (string & {});

export interface TelegramWebApp {
  initData: string;
  initDataUnsafe: {
    user?: TelegramUser;
    receiver?: TelegramUser;
    chat_type?: "sender" | "private" | "group" | "supergroup";
    chat_instance?: string;
    start_param?: string;
    can_send_after?: number;
    auth_date?: number;
    signature?: string;
    hash?: string;
  };
  version: string;
  platform: string;
  colorScheme: "light" | "dark";
  themeParams: TelegramThemeParams;
  viewportHeight: number;
  viewportStableHeight: number;
  isExpanded: boolean;
  isActive: boolean;
  headerColor?: string;
  backgroundColor?: string;
  bottomBarColor?: string;
  HapticFeedback?: TelegramHaptic;
  BackButton?: TelegramBackButton;
  MainButton?: TelegramMainButton;
  SettingsButton?: TelegramSettingsButton;
  CloudStorage?: TelegramCloudStorage;
  BiometricManager?: TelegramBiometric;
  /** Bot API 8.0+ — fullscreen mode. */
  isFullscreen?: boolean;
  requestFullscreen?(): void;
  exitFullscreen?(): void;
  Accelerometer?: TelegramInertialSensor;
  Gyroscope?: TelegramInertialSensor;
  ready(): void;
  expand(): void;
  close(): void;
  onEvent(event: TelegramEventType, handler: () => void): void;
  offEvent(event: TelegramEventType, handler: () => void): void;
  sendData(data: string): void;
  openLink(url: string, options?: { try_instant_view?: boolean }): void;
  openTelegramLink(url: string): void;
  openInvoice(url: string, callback?: (status: InvoiceStatus, payload?: string) => void): void;
  showAlert(message: string, callback?: () => void): void;
  showConfirm(message: string, callback?: (confirmed: boolean) => void): void;
  showPopup(params: TelegramPopupParams, callback?: (buttonId?: string) => void): void;
  setHeaderColor(color: string): void;
  setBackgroundColor(color: string): void;
  setBottomBarColor?(color: string): void;
  enableClosingConfirmation(): void;
  disableClosingConfirmation(): void;
  showScanQrPopup(
    params: { text?: string },
    callback?: (text: string) => boolean | void
  ): void;
  closeScanQrPopup(): void;
  requestWriteAccess?(callback?: (granted: boolean) => void): void;
  requestContact?(callback?: (granted: boolean) => void): void;
}

/** Returns the injected WebApp singleton, or undefined outside Telegram/SSR/node. */
export function getWebApp(): TelegramWebApp | undefined {
  if (typeof window === "undefined") return undefined;
  return (window as { Telegram?: { WebApp?: TelegramWebApp } }).Telegram?.WebApp;
}
