import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  extractTelegramInitData,
  parseTgWebAppData,
  persistTelegramHash,
  readTelegramInitData,
  waitForTelegramInitData,
} from "../src/init-data";

const SAMPLE = "auth_date=1700000000&user=%7B%22id%22%3A1%7D&hash=abc";

class FakeStorage {
  readonly map = new Map<string, string>();
  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.map.set(key, String(value));
  }
  removeItem(key: string): void {
    this.map.delete(key);
  }
}

function stubBrowserEnv({
  hash = "",
  search = "",
  initData,
  sessionStorage = true,
}: { hash?: string; search?: string; initData?: string; sessionStorage?: boolean } = {}): void {
  const win: Record<string, unknown> = { location: { hash, search } };
  if (initData !== undefined) {
    win.Telegram = { WebApp: { initData } };
  }
  vi.stubGlobal("window", win);
  if (sessionStorage) vi.stubGlobal("sessionStorage", new FakeStorage());
  if (hash.includes("tgWebAppData=")) vi.stubGlobal("location", { hash });
}

beforeEach(() => {
  vi.unstubAllGlobals();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("parseTgWebAppData", () => {
  it("reads a Telegram launch hash", () => {
    expect(parseTgWebAppData(`#tgWebAppData=${encodeURIComponent(SAMPLE)}&tgWebAppVersion=8.0`)).toBe(
      SAMPLE
    );
  });

  it("reads an SPA-style hash path with a query", () => {
    expect(parseTgWebAppData(`#/tg-gate?tgWebAppData=${encodeURIComponent(SAMPLE)}`)).toBe(SAMPLE);
  });

  it("reads a query string", () => {
    expect(parseTgWebAppData(`?tgWebAppData=${encodeURIComponent(SAMPLE)}`)).toBe(SAMPLE);
  });

  it("returns empty when the param is missing", () => {
    expect(parseTgWebAppData("#foo=bar")).toBe("");
    expect(parseTgWebAppData("")).toBe("");
    expect(parseTgWebAppData(undefined)).toBe("");
  });
});

describe("extractTelegramInitData", () => {
  it("prefers WebApp.initData when present", () => {
    expect(
      extractTelegramInitData({
        webAppInitData: SAMPLE,
        hash: "#tgWebAppData=other",
      })
    ).toBe(SAMPLE);
  });

  it("falls back to the location hash", () => {
    expect(
      extractTelegramInitData({
        hash: `#tgWebAppData=${encodeURIComponent(SAMPLE)}&tgWebAppPlatform=ios`,
      })
    ).toBe(SAMPLE);
  });

  it("falls back to the original navigation URL after replaceState wipes the hash", () => {
    expect(
      extractTelegramInitData({
        hash: "",
        navigationUrl: `https://app.example.com/tg-gate#tgWebAppData=${encodeURIComponent(SAMPLE)}`,
      })
    ).toBe(SAMPLE);
  });

  it("falls back to the bp_tg_hash snapshot", () => {
    expect(
      extractTelegramInitData({
        session: { bp_tg_hash: `#tgWebAppData=${encodeURIComponent(SAMPLE)}` },
      })
    ).toBe(SAMPLE);
  });

  it("falls back to telegram-web-app.js sessionStorage", () => {
    expect(
      extractTelegramInitData({
        session: { __telegram__initParams: JSON.stringify({ tgWebAppData: SAMPLE }) },
      })
    ).toBe(SAMPLE);
  });

  it("returns empty when nothing looks like Mini App launch data", () => {
    expect(extractTelegramInitData({ hash: "#", search: "", session: {} })).toBe("");
  });

  it("is empty for a normal browser tab with no launch payload", () => {
    expect(extractTelegramInitData({ hash: "#", search: "?next=/", session: {} })).toBe("");
  });
});

describe("readTelegramInitData", () => {
  it("reads from window.Telegram.WebApp.initData", () => {
    stubBrowserEnv({ initData: SAMPLE });
    expect(readTelegramInitData()).toBe(SAMPLE);
  });

  it("reads from the location hash", () => {
    stubBrowserEnv({ hash: `#tgWebAppData=${encodeURIComponent(SAMPLE)}` });
    expect(readTelegramInitData()).toBe(SAMPLE);
  });

  it("returns empty in a plain browser", () => {
    stubBrowserEnv({ search: "?next=/" });
    expect(readTelegramInitData()).toBe("");
  });
});

describe("persistTelegramHash", () => {
  it("stores launch hashes for later recovery", () => {
    stubBrowserEnv();
    const hash = `#tgWebAppData=${encodeURIComponent(SAMPLE)}`;
    persistTelegramHash(hash);
    const store = (sessionStorage as unknown as FakeStorage).map;
    expect(store.get("bp_tg_hash")).toBe(hash);
  });

  it("ignores hashes without launch data", () => {
    stubBrowserEnv();
    persistTelegramHash("#just-a-route");
    const store = (sessionStorage as unknown as FakeStorage).map;
    expect(store.has("bp_tg_hash")).toBe(false);
  });

  it("recovers after the hash is wiped by an SPA redirect", () => {
    const storage = new FakeStorage();
    vi.stubGlobal("sessionStorage", storage);
    const hash = `#tgWebAppData=${encodeURIComponent(SAMPLE)}`;
    persistTelegramHash(hash);
    // Simulate the router having replaced the URL: hash gone, storage kept.
    vi.stubGlobal("window", { location: { hash: "", search: "" } });
    expect(readTelegramInitData()).toBe(SAMPLE);
  });
});

describe("waitForTelegramInitData", () => {
  it("resolves immediately when data is present", async () => {
    stubBrowserEnv({ initData: SAMPLE });
    expect(await waitForTelegramInitData(100)).toBe(SAMPLE);
  });

  it("resolves empty after the timeout when nothing appears", async () => {
    stubBrowserEnv();
    const started = Date.now();
    expect(await waitForTelegramInitData(60)).toBe("");
    expect(Date.now() - started).toBeGreaterThanOrEqual(50);
  });
});
