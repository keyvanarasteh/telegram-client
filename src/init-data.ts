/**
 * SPA initData recovery.
 *
 * Ported from yashar pro-panel `src/lib/telegram/init-data.ts` (tested there).
 *
 * Telegram injects Mini App launch params as `#tgWebAppData=...` (and stores
 * them in sessionStorage once telegram-web-app.js has run). SPA routers and
 * HTTP redirects can drop that hash before the app reads it — so auth must
 * read every source the official script itself uses, plus a snapshot taken
 * at boot (`persistTelegramHash`).
 */

export type InitDataSources = {
  webAppInitData?: string;
  hash?: string;
  search?: string;
  navigationUrl?: string;
  session?: Record<string, string | null | undefined>;
};

function firstNonEmpty(...values: Array<string | null | undefined>): string {
  for (const value of values) {
    if (value && value.length > 0) return value;
  }
  return "";
}

/** Pull `tgWebAppData` out of a hash fragment or query string. */
export function parseTgWebAppData(fragmentOrQuery: string | undefined | null): string {
  if (!fragmentOrQuery) return "";
  const stripped = fragmentOrQuery.replace(/^[#?]/, "");
  if (!stripped) return "";
  const query = stripped.includes("?") ? stripped.slice(stripped.indexOf("?") + 1) : stripped;
  try {
    return new URLSearchParams(query).get("tgWebAppData") ?? "";
  } catch {
    return "";
  }
}

function fromNavigationUrl(url: string | undefined): string {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    return firstNonEmpty(parseTgWebAppData(parsed.hash), parseTgWebAppData(parsed.search));
  } catch {
    const hashAt = url.indexOf("#");
    if (hashAt >= 0) return parseTgWebAppData(url.slice(hashAt));
    const queryAt = url.indexOf("?");
    if (queryAt >= 0) return parseTgWebAppData(url.slice(queryAt));
    return "";
  }
}

function fromSession(session: InitDataSources["session"]): string {
  if (!session) return "";
  const snap = parseTgWebAppData(session.bp_tg_hash ?? "");
  if (snap) return snap;
  const raw = session.__telegram__initParams;
  if (!raw) return "";
  try {
    const parsed = JSON.parse(raw) as { tgWebAppData?: unknown };
    return typeof parsed?.tgWebAppData === "string" ? parsed.tgWebAppData : "";
  } catch {
    return parseTgWebAppData(raw);
  }
}

export function extractTelegramInitData(sources: InitDataSources): string {
  return firstNonEmpty(
    sources.webAppInitData,
    parseTgWebAppData(sources.hash),
    parseTgWebAppData(sources.search),
    fromNavigationUrl(sources.navigationUrl),
    fromSession(sources.session)
  );
}

function navigationUrl(): string {
  try {
    const entry = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    return entry?.name ?? "";
  } catch {
    return "";
  }
}

function sessionSnapshot(): Record<string, string | null> {
  try {
    return {
      bp_tg_hash: sessionStorage.getItem("bp_tg_hash"),
      __telegram__initParams: sessionStorage.getItem("__telegram__initParams"),
    };
  } catch {
    return {};
  }
}

export function readTelegramInitData(): string {
  if (typeof window === "undefined") return "";
  const webApp = getWebAppInitData();
  return extractTelegramInitData({
    webAppInitData: webApp,
    hash: window.location.hash,
    search: window.location.search,
    navigationUrl: navigationUrl(),
    session: sessionSnapshot(),
  });
}

function getWebAppInitData(): string | undefined {
  return (window as { Telegram?: { WebApp?: { initData?: string } } }).Telegram?.WebApp?.initData;
}

export function persistTelegramHash(hash = typeof location === "undefined" ? "" : location.hash): void {
  if (typeof sessionStorage === "undefined") return;
  if (!hash.includes("tgWebAppData=")) return;
  try {
    sessionStorage.setItem("bp_tg_hash", hash);
  } catch {
    /* private mode / quota */
  }
}

export async function waitForTelegramInitData(timeoutMs = 800): Promise<string> {
  const started = Date.now();
  let data = readTelegramInitData();
  while (!data && Date.now() - started < timeoutMs) {
    await new Promise((resolve) => setTimeout(resolve, 50));
    data = readTelegramInitData();
  }
  return data;
}
