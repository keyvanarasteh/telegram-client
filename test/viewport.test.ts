import { describe, expect, it } from "vitest";
import { applyViewportVars, clearViewportVars, viewportCssVars } from "../src/viewport";

describe("viewportCssVars", () => {
  it("falls back to 100dvh and zero content insets", () => {
    expect(viewportCssVars()).toEqual({
      "--app-height": "100dvh",
      "--safe-top": "max(0px, env(safe-area-inset-top, 0px))",
      "--safe-right": "max(0px, env(safe-area-inset-right, 0px))",
      "--safe-bottom": "max(0px, env(safe-area-inset-bottom, 0px))",
      "--safe-left": "max(0px, env(safe-area-inset-left, 0px))",
      "--tg-content-top": "0px",
      "--tg-content-right": "0px",
      "--tg-content-bottom": "0px",
      "--tg-content-left": "0px",
    });
  });

  it("uses Telegram stable height and insets when present", () => {
    const vars = viewportCssVars({
      viewportStableHeight: 640,
      safeArea: { top: 47, bottom: 34, left: 0, right: 0 },
      contentSafeArea: { top: 12, bottom: 8, left: 0, right: 0 },
    });
    expect(vars["--app-height"]).toBe("640px");
    expect(vars["--safe-top"]).toBe("max(47px, env(safe-area-inset-top, 0px))");
    expect(vars["--safe-bottom"]).toBe("max(34px, env(safe-area-inset-bottom, 0px))");
    expect(vars["--tg-content-top"]).toBe("12px");
    expect(vars["--tg-content-bottom"]).toBe("8px");
  });

  it("ignores zero or non-finite viewport heights", () => {
    expect(viewportCssVars({ viewportStableHeight: 0 })["--app-height"]).toBe("100dvh");
    expect(viewportCssVars({ viewportStableHeight: Number.NaN })["--app-height"]).toBe("100dvh");
  });
});

function fakeElement(): HTMLElement & { props: Map<string, string> } {
  const props = new Map<string, string>();
  return {
    props,
    style: {
      setProperty: (name: string, value: string) => props.set(name, value),
      removeProperty: (name: string) => props.delete(name),
    },
  } as unknown as HTMLElement & { props: Map<string, string> };
}

describe("applyViewportVars / clearViewportVars", () => {
  it("sets every variable and clears them again", () => {
    const el = fakeElement();
    applyViewportVars(el, viewportCssVars({ viewportStableHeight: 640 }));
    expect(el.props.get("--app-height")).toBe("640px");
    expect(el.props.size).toBe(9);
    clearViewportVars(el);
    expect(el.props.size).toBe(0);
  });
});
