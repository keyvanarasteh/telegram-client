import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { currentVersion, isInTelegram, isMethodSupported, isVersionSupported } from "../src/version";

interface StubOptions {
  version?: string;
  initData?: string;
}

function stubWebApp({ version, initData = "" }: StubOptions): void {
  const webApp = version === undefined ? undefined : { version, initData };
  vi.stubGlobal(
    "window",
    webApp ? { Telegram: { WebApp: webApp } } : {}
  );
}

beforeEach(() => {
  vi.unstubAllGlobals();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("isVersionSupported", () => {
  it("compares major and minor segments", () => {
    stubWebApp({ version: "6.0" });
    expect(isVersionSupported("6.0")).toBe(true);
    expect(isVersionSupported("6.1")).toBe(false);
  });

  it("passes when current is newer", () => {
    stubWebApp({ version: "7.2" });
    expect(isVersionSupported("6.9")).toBe(true);
  });

  it("treats a missing minor segment as .0", () => {
    stubWebApp({ version: "6" });
    expect(isVersionSupported("6.0")).toBe(true);
    expect(isVersionSupported("6.1")).toBe(false);
  });
});

describe("currentVersion", () => {
  it("falls back to 6.0 without Telegram", () => {
    vi.stubGlobal("window", {});
    expect(currentVersion()).toBe("6.0");
  });

  it("returns the client version when present", () => {
    stubWebApp({ version: "8.0" });
    expect(currentVersion()).toBe("8.0");
  });
});

describe("isInTelegram", () => {
  it("is false without initData", () => {
    stubWebApp({ version: "8.0", initData: "" });
    expect(isInTelegram()).toBe(false);
  });

  it("is true with non-empty initData", () => {
    stubWebApp({ version: "8.0", initData: "user=%7B%22id%22%3A1%7D&hash=abc" });
    expect(isInTelegram()).toBe(true);
  });
});

describe("isMethodSupported", () => {
  it("gates cloudStorage at 6.9", () => {
    stubWebApp({ version: "6.7" });
    expect(isMethodSupported("cloudStorage")).toBe(false);
    stubWebApp({ version: "6.9" });
    expect(isMethodSupported("cloudStorage")).toBe(true);
  });

  it("gates biometricManager at 7.2", () => {
    stubWebApp({ version: "7.0" });
    expect(isMethodSupported("biometricManager")).toBe(false);
    stubWebApp({ version: "7.2" });
    expect(isMethodSupported("biometricManager")).toBe(true);
  });
});
