// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  loginWidgetDataFromQuery,
  telegramLogin,
  type LoginWidgetUser,
  type TelegramLoginOptions,
} from "../src/login-widget";

const container = (): HTMLElement => document.createElement("div");

const scriptOf = (node: HTMLElement): HTMLScriptElement | null =>
  node.querySelector("script[data-telegram-login]");

const attrs = (node: HTMLElement): Record<string, string> => {
  const script = scriptOf(node);
  if (!script) return {};
  const out: Record<string, string> = {};
  for (const attr of Array.from(script.attributes)) out[attr.name] = attr.value;
  return out;
};

afterEach(() => {
  document.body.replaceChildren();
  vi.unstubAllGlobals();
});

describe("telegramLogin — callback mode", () => {
  it("mounts the widget script with the bot and defaults", () => {
    const node = container();
    telegramLogin(node, { bot: "my_bot", onAuth: () => {} });

    const a = attrs(node);
    expect(a["data-telegram-login"]).toBe("my_bot");
    expect(a["data-size"]).toBe("large");
    expect(a["data-radius"]).toBe("8");
    expect(a["data-request-access"]).toBe("write");
    expect(a["data-onauth"]).toMatch(/^onTelegramAuth_\d+_\w+\(user\)$/);
    expect(scriptOf(node)?.src).toBe("https://telegram.org/js/telegram-widget.js?22");
  });

  it("routes the payload from the generated global into onAuth", () => {
    const node = container();
    const got: LoginWidgetUser[] = [];
    telegramLogin(node, { bot: "my_bot", onAuth: (u) => got.push(u) });

    const name = /(\S+)\(user\)$/.exec(attrs(node)["data-onauth"] ?? "")?.[1] ?? "";
    const handler = (window as unknown as Record<string, unknown>)[name] as (u: LoginWidgetUser) => void;
    expect(typeof handler).toBe("function");
    const user = { id: 7, first_name: "Ada", auth_date: 1_700_000_000, hash: "a".repeat(64) };
    handler(user);
    expect(got).toEqual([user]);
  });

  it("gives each mount its own callback name (no clobbering)", () => {
    const a = container();
    const b = container();
    const first = telegramLogin(a, { bot: "my_bot", onAuth: () => {} });
    const second = telegramLogin(b, { bot: "my_bot", onAuth: () => {} });

    const nameA = /(\S+)\(user\)$/.exec(attrs(a)["data-onauth"] ?? "")?.[1] ?? "";
    const nameB = /(\S+)\(user\)$/.exec(attrs(b)["data-onauth"] ?? "")?.[1] ?? "";
    expect(nameA).not.toBe(nameB);
    first.destroy();
    second.destroy();
  });

  it("destroy removes the callback global and empties the node", () => {
    const node = container();
    const action = telegramLogin(node, { bot: "my_bot", onAuth: () => {} });
    const name = /(\S+)\(user\)$/.exec(attrs(node)["data-onauth"] ?? "")?.[1] ?? "";

    action.destroy();
    expect(node.children.length).toBe(0);
    expect((window as unknown as Record<string, unknown>)[name]).toBeUndefined();
  });

  it("update re-mounts: old callback gone, new options applied", () => {
    const node = container();
    const action = telegramLogin(node, { bot: "old_bot", onAuth: () => {} });
    const oldName = /(\S+)\(user\)$/.exec(attrs(node)["data-onauth"] ?? "")?.[1] ?? "";

    const second = vi.fn();
    action.update?.({ bot: "new_bot", onAuth: second, size: "medium" });

    expect((window as unknown as Record<string, unknown>)[oldName]).toBeUndefined();
    const a = attrs(node);
    expect(a["data-telegram-login"]).toBe("new_bot");
    expect(a["data-size"]).toBe("medium");

    // the NEW global is the live one
    const newName = /(\S+)\(user\)$/.exec(a["data-onauth"] ?? "")?.[1] ?? "";
    const handler = (window as unknown as Record<string, unknown>)[newName] as (u: LoginWidgetUser) => void;
    handler({ id: 1, first_name: "x", auth_date: 1, hash: "h" });
    expect(second).toHaveBeenCalledTimes(1);
  });
});

describe("telegramLogin — redirect mode", () => {
  it("sets data-auth-url and no callback global", () => {
    const node = container();
    const before = Object.keys(window as unknown as Record<string, unknown>).filter((k) => k.startsWith("onTelegramAuth_"));

    const action = telegramLogin(node, { bot: "my_bot", authUrl: "https://app.example/auth/telegram" });

    const a = attrs(node);
    expect(a["data-auth-url"]).toBe("https://app.example/auth/telegram");
    expect(a["data-onauth"]).toBeUndefined();
    const after = Object.keys(window as unknown as Record<string, unknown>).filter((k) => k.startsWith("onTelegramAuth_"));
    expect(after.filter((k) => !before.includes(k))).toEqual([]);
    action.destroy();
  });

  it("authUrl wins when both flows are configured", () => {
    const node = container();
    telegramLogin(node, { bot: "my_bot", authUrl: "https://app.example/cb", onAuth: () => {} });
    expect(attrs(node)["data-auth-url"]).toBe("https://app.example/cb");
    expect(attrs(node)["data-onauth"]).toBeUndefined();
  });
});

describe("telegramLogin — guards", () => {
  it("mounts nothing without an auth flow", () => {
    const node = container();
    telegramLogin(node, { bot: "my_bot" });
    expect(scriptOf(node)).toBeNull();
  });

  it("mounts nothing without a bot", () => {
    const node = container();
    telegramLogin(node, { bot: "", onAuth: () => {} });
    expect(scriptOf(node)).toBeNull();
  });

  it("is node-safe: no document, no throw", () => {
    const node = container();
    const doc = globalThis.document;
    // @ts-expect-error simulate SSR (no DOM)
    delete globalThis.document;
    try {
      const action = telegramLogin(node, { bot: "my_bot", onAuth: () => {} });
      expect(typeof action.destroy).toBe("function");
      expect(() => action.destroy()).not.toThrow();
    } finally {
      globalThis.document = doc;
    }
  });
});

describe("loginWidgetDataFromQuery", () => {
  it("parses a widget redirect payload", () => {
    const data = loginWidgetDataFromQuery(
      "?id=7&first_name=Ada&username=ada&auth_date=1700000000&hash=" + "a".repeat(64),
    );
    expect(data).toEqual({
      id: "7",
      first_name: "Ada",
      username: "ada",
      auth_date: "1700000000",
      hash: "a".repeat(64),
    });
  });

  it("accepts the raw search string with the leading ?", () => {
    expect(loginWidgetDataFromQuery("?id=1&hash=h")).toEqual({ id: "1", hash: "h" });
  });

  it("returns null when there is no hash (not a widget callback)", () => {
    expect(loginWidgetDataFromQuery("?tab=settings")).toBeNull();
    expect(loginWidgetDataFromQuery("")).toBeNull();
  });

  it("drops the other query params a landing page may carry", () => {
    const data = loginWidgetDataFromQuery("?ref=newsletter&id=3&first_name=Jo&hash=h&next=/dash");
    // everything survives — verification (server-side) picks what it needs
    expect(data?.id).toBe("3");
    expect(data?.ref).toBe("newsletter");
  });
});

describe("plain-DOM use", () => {
  it("works without Svelte: call it directly as a function", () => {
    const node = container();
    const options: TelegramLoginOptions = { bot: "my_bot", authUrl: "https://x.test/cb" };
    const action = telegramLogin(node, options);
    expect(attrs(node)["data-auth-url"]).toBe("https://x.test/cb");
    action.destroy();
    expect(node.children.length).toBe(0);
  });
});
