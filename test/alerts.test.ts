import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { haptic, showAlert, showConfirm, showPopup } from "../src/alerts";

type AlertFn = (message?: unknown) => void;

function stubBrowser(alerts: AlertFn[] = [], confirms: Array<(message?: unknown) => boolean> = []): void {
  vi.stubGlobal("window", {
    alert: vi.fn((...args: Parameters<AlertFn>) => alerts.shift()?.(...args)),
    confirm: vi.fn((...args: unknown[]) => confirms.shift()?.(args[0]) ?? false),
  });
}

function stubTelegram(
  version: string,
  overrides: Record<string, unknown> = {},
  initData = "user=%7B%22id%22%3A1%7D&hash=abc"
): void {
  vi.stubGlobal("window", {
    alert: vi.fn(),
    confirm: vi.fn(() => false),
    Telegram: {
      WebApp: {
        version,
        initData,
        showAlert: vi.fn(),
        showConfirm: vi.fn(),
        showPopup: vi.fn(),
        HapticFeedback: {
          impactOccurred: vi.fn(),
          notificationOccurred: vi.fn(),
          selectionChanged: vi.fn(),
        },
        ...overrides,
      },
    },
  });
}

beforeEach(() => {
  vi.unstubAllGlobals();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("showAlert", () => {
  it("falls back to window.alert without Telegram", () => {
    stubBrowser();
    showAlert("hello");
    expect(window.alert).toHaveBeenCalledWith("hello");
  });

  it("falls back when the client is too old (showAlert needs 6.2)", () => {
    stubTelegram("6.1");
    showAlert("hello");
    expect(window.alert).toHaveBeenCalledWith("hello");
    expect((window as unknown as { Telegram: { WebApp: { showAlert: ReturnType<typeof vi.fn> } } }).Telegram.WebApp.showAlert).not.toHaveBeenCalled();
  });

  it("delegates to Telegram when supported", () => {
    stubTelegram("6.2");
    showAlert("hello");
    expect(window.alert).not.toHaveBeenCalled();
    const app = (window as unknown as { Telegram: { WebApp: { showAlert: ReturnType<typeof vi.fn> } } }).Telegram.WebApp;
    expect(app.showAlert).toHaveBeenCalledWith("hello");
  });

  it("delegates when Telegram is absent but initData arrives late — no crash", () => {
    stubBrowser();
    expect(() => showAlert("")).not.toThrow();
  });
});

describe("showConfirm", () => {
  it("falls back to window.confirm and forwards the boolean", () => {
    stubBrowser([], [() => true]);
    const cb = vi.fn();
    showConfirm("sure?", cb);
    expect(window.confirm).toHaveBeenCalledWith("sure?");
    expect(cb).toHaveBeenCalledWith(true);
  });

  it("delegates to Telegram when supported", () => {
    stubTelegram("6.2");
    const cb = vi.fn();
    showConfirm("sure?", cb);
    expect(window.confirm).not.toHaveBeenCalled();
    const app = (window as unknown as { Telegram: { WebApp: { showConfirm: ReturnType<typeof vi.fn> } } }).Telegram.WebApp;
    expect(app.showConfirm).toHaveBeenCalledWith("sure?", cb);
  });
});

describe("showPopup", () => {
  it("falls back to alert with title prefix and ok callback", () => {
    stubBrowser();
    const cb = vi.fn();
    showPopup({ title: "Title", message: "Body" }, cb);
    expect(window.alert).toHaveBeenCalledWith("Title\n\nBody");
    expect(cb).toHaveBeenCalledWith("ok");
  });

  it("delegates to Telegram when supported", () => {
    stubTelegram("6.2");
    const cb = vi.fn();
    const params = { title: "T", message: "B" };
    showPopup(params, cb);
    const app = (window as unknown as { Telegram: { WebApp: { showPopup: ReturnType<typeof vi.fn> } } }).Telegram.WebApp;
    expect(app.showPopup).toHaveBeenCalledWith(params, cb);
  });
});

describe("haptic", () => {
  it("no-ops without Telegram", () => {
    stubBrowser();
    expect(() => {
      haptic.impact("heavy");
      haptic.notification("success");
      haptic.selection();
    }).not.toThrow();
  });

  it("delegates to HapticFeedback when present", () => {
    stubTelegram("6.1");
    const app = (window as unknown as {
      Telegram: { WebApp: { HapticFeedback: { impactOccurred: ReturnType<typeof vi.fn>; notificationOccurred: ReturnType<typeof vi.fn>; selectionChanged: ReturnType<typeof vi.fn> } } };
    }).Telegram.WebApp;
    haptic.impact("heavy");
    haptic.notification("error");
    haptic.selection();
    expect(app.HapticFeedback.impactOccurred).toHaveBeenCalledWith("heavy");
    expect(app.HapticFeedback.notificationOccurred).toHaveBeenCalledWith("error");
    expect(app.HapticFeedback.selectionChanged).toHaveBeenCalled();
  });
});
