import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { removeTelegramMock, setupTelegramMock } from "../src/mock";
import { isInTelegram, currentVersion } from "../src/version";
import { getWebApp } from "../src/types";

beforeEach(() => {
  vi.unstubAllGlobals();
});

afterEach(() => {
  removeTelegramMock();
  vi.unstubAllGlobals();
});

describe("setupTelegramMock", () => {
  it("installs a fake WebApp when no Telegram exists", () => {
    vi.stubGlobal("window", {});
    expect(setupTelegramMock()).toBe(true);
    expect(getWebApp()?.version).toBe("8.0");
    expect(getWebApp()?.platform).toBe("tdesktop");
    expect(isInTelegram()).toBe(true);
    expect(currentVersion()).toBe("8.0");
  });

  it("never overwrites a real Telegram environment", () => {
    vi.stubGlobal("window", {
      Telegram: { WebApp: { version: "9.9", initData: "real" } },
    });
    expect(setupTelegramMock()).toBe(false);
    expect(getWebApp()?.version).toBe("9.9");
  });

  it("is a no-op outside the browser", () => {
    // no window stub — node env has none by default
    expect(setupTelegramMock()).toBe(false);
  });

  it("accepts custom user, platform and theme", () => {
    vi.stubGlobal("window", {});
    setupTelegramMock({
      platform: "ios",
      version: "7.0",
      user: { id: 42, first_name: "Test" },
    });
    const app = getWebApp()!;
    expect(app.platform).toBe("ios");
    expect(app.version).toBe("7.0");
    expect(app.initDataUnsafe.user?.id).toBe(42);
    expect(app.initData).toContain("user=");
    expect(app.initData).toContain("auth_date=");
    expect(app.initData).toContain("hash=");
  });

  it("re-applies cleanly when called twice", () => {
    vi.stubGlobal("window", {});
    expect(setupTelegramMock({ platform: "ios" })).toBe(true);
    expect(setupTelegramMock({ platform: "android" })).toBe(true);
    expect(getWebApp()?.platform).toBe("android");
  });
});

describe("removeTelegramMock", () => {
  it("restores the pre-mock state", () => {
    vi.stubGlobal("window", {});
    setupTelegramMock();
    removeTelegramMock();
    expect(getWebApp()).toBeUndefined();
  });

  it("keeps a real Telegram environment after removal attempt", () => {
    vi.stubGlobal("window", {
      Telegram: { WebApp: { version: "9.9", initData: "real" } },
    });
    setupTelegramMock(); // refused
    removeTelegramMock(); // not installed — must not touch the real one
    expect(getWebApp()?.initData).toBe("real");
  });
});

describe("mock WebApp surface", () => {
  it("provides safe no-op methods used by the client modules", () => {
    vi.stubGlobal("window", { alert: () => undefined, confirm: () => false });
    setupTelegramMock();
    const app = getWebApp()!;
    expect(() => {
      app.ready();
      app.expand();
      app.showAlert("hi");
      app.showConfirm("sure?", (ok) => expect(ok).toBe(false));
      app.showPopup({ message: "m" }, (id) => expect(id).toBe("ok"));
      app.HapticFeedback?.impactOccurred("light");
      app.onEvent("themeChanged", () => undefined);
      app.offEvent("themeChanged", () => undefined);
    }).not.toThrow();
  });
});
