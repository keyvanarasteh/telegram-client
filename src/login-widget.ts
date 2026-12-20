/**
 * Telegram Login Widget loader — a Svelte action (`use:telegramLogin`) that
 * mounts https://telegram.org's widget script and supports both official flows:
 *
 * - callback mode (iSee `TelegramWidget.svelte`): `data-onauth` with a
 *   generated global function; the payload lands in your `onAuth` handler.
 * - redirect mode (iBone `Login.svelte`): `data-auth-url`; Telegram navigates
 *   to your URL with the payload as query parameters (parse them with
 *   `loginWidgetDataFromQuery`, verify server-side with @tgstack/tg-auth's
 *   `verifyLoginWidgetData`).
 *
 * Plain TS on purpose — a Svelte action is just `(node, param) => { update?,
 * destroy? }`, so this needs no `svelte` import and works in Svelte 4 and 5
 * (and plain DOM: `telegramLogin(node, options)` is callable directly).
 * SSR/node-safe: without a `document` it returns a no-op action.
 *
 * The widget script reads its options from data attributes and Telegram calls
 * the callback global by name, so each mount gets its own script tag (the
 * script processes only its own tag) and its own callback name.
 */

/** The flat user object Telegram hands over (already signed with `hash`). */
export interface LoginWidgetUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date: number;
  hash: string;
}

export interface TelegramLoginOptions {
  /** Bot username owning the widget (without @). Required to render. */
  bot: string;
  /** Redirect flow: Telegram navigates here after auth (wins over `onAuth`). */
  authUrl?: string;
  /** Callback flow: invoked with the signed payload the user approved. */
  onAuth?: (user: LoginWidgetUser) => void;
  size?: "small" | "medium" | "large";
  cornerRadius?: number;
  /** "write" asks for sending messages; "read" is contact info only. */
  requestAccess?: "read" | "write";
}

export interface WidgetAction {
  update?(options: TelegramLoginOptions): void;
  destroy(): void;
}

const WIDGET_SCRIPT = "https://telegram.org/js/telegram-widget.js?22";

export function telegramLogin(node: HTMLElement, options: TelegramLoginOptions): WidgetAction {
  let current = options;
  let callbackName: string | undefined;

  const mount = (opts: TelegramLoginOptions) => {
    teardown();
    // No auth flow configured (or nowhere to render): leave the node empty —
    // Telegram's widget needs a data-onauth or data-auth-url to do anything.
    if (typeof document === "undefined" || !opts.bot || (!opts.authUrl && !opts.onAuth)) return;

    if (!opts.authUrl && opts.onAuth) {
      callbackName = `onTelegramAuth_${mountCounter++}_${Math.random().toString(36).slice(2, 8)}`;
      (window as unknown as Record<string, unknown>)[callbackName] = (user: LoginWidgetUser) => opts.onAuth?.(user);
    }

    const script = document.createElement("script");
    script.async = true;
    script.src = WIDGET_SCRIPT;
    script.setAttribute("data-telegram-login", opts.bot);
    script.setAttribute("data-size", opts.size ?? "large");
    script.setAttribute("data-radius", String(opts.cornerRadius ?? 8));
    script.setAttribute("data-request-access", opts.requestAccess ?? "write");
    if (opts.authUrl) {
      script.setAttribute("data-auth-url", opts.authUrl);
    } else if (callbackName) {
      script.setAttribute("data-onauth", `${callbackName}(user)`);
    }
    node.replaceChildren(script);
  };

  const teardown = () => {
    if (callbackName) {
      delete (window as unknown as Record<string, unknown>)[callbackName];
      callbackName = undefined;
    }
    node.replaceChildren();
  };

  mount(options);

  return {
    update(next: TelegramLoginOptions) {
      current = next;
      mount(current);
    },
    destroy: teardown,
  };
}

let mountCounter = 0;

/**
 * The redirect-mode landing: extracts the widget payload out of the query
 * string Telegram appended to your `authUrl`. Null when there is no `hash`
 * (i.e. this navigation was not a widget callback). The result is UNVERIFIED
 * data — run it through the server-side `verifyLoginWidgetData` before use.
 */
export function loginWidgetDataFromQuery(query: string): Record<string, unknown> | null {
  const params = new URLSearchParams(query.startsWith("?") ? query.slice(1) : query);
  if (!params.get("hash")) return null;
  const data: Record<string, unknown> = {};
  for (const [key, value] of params) data[key] = value;
  return data;
}
