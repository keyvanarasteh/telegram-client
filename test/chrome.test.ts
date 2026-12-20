// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { applyChromeColors, chromeColors } from "../src/chrome";

interface Recorder {
  header?: string;
  background?: string;
  bottom?: string;
}

function installRecorder(version = "9.0", overrides: Record<string, unknown> = {}) {
  const rec: Recorder = {};
  (window as { Telegram?: unknown }).Telegram = {
    WebApp: {
      initData: "user=%7B%7D&auth_date=1&hash=abc",
      version,
      themeParams: { bg_color: "#112233" },
      setHeaderColor: (c: string) => (rec.header = c),
      setBackgroundColor: (c: string) => (rec.background = c),
      setBottomBarColor: (c: string) => (rec.bottom = c),
      ...overrides,
    },
  };
  return rec;
}

afterEach(() => {
  delete (window as { Telegram?: unknown }).Telegram;
});

describe("chromeColors", () => {
  it("uses themeParams.bg_color with a white fallback", () => {
    expect(chromeColors({ bg_color: "#112233" })).toEqual({ header: "#112233", background: "#112233", bottomBar: "#112233" });
    expect(chromeColors({})).toEqual({ header: "#ffffff", background: "#ffffff", bottomBar: "#ffffff" });
    expect(chromeColors(undefined)).toEqual({ header: "#ffffff", background: "#ffffff", bottomBar: "#ffffff" });
  });
});

describe("applyChromeColors", () => {
  it("sets header/background (6.1) and bottom bar (6.9)", () => {
    const rec = installRecorder();
    expect(applyChromeColors()).toBe(true);
    expect(rec).toEqual({ header: "#112233", background: "#112233", bottom: "#112233" });
  });

  it("no-ops below 6.1", () => {
    const rec = installRecorder("6.0");
    expect(applyChromeColors()).toBe(false);
    expect(rec).toEqual({});
  });

  it("skips the bottom bar under 6.9 without failing the rest", () => {
    const rec = installRecorder("6.2", { setBottomBarColor: undefined });
    expect(applyChromeColors()).toBe(true);
    expect(rec.header).toBe("#112233");
    expect(rec.bottom).toBeUndefined();
  });

  it("returns false outside Telegram", () => {
    expect(applyChromeColors()).toBe(false);
  });
});
