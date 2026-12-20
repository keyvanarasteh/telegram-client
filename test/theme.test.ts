import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { themeCssVars } from "../src/theme";
import type { TelegramThemeParams } from "../src/types";

beforeEach(() => {
  vi.unstubAllGlobals();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("themeCssVars", () => {
  it("maps every defined color param to its CSS variable", () => {
    const vars = themeCssVars({
      bg_color: "#0f0f10",
      text_color: "#e8e8ec",
      button_color: "#2d6df6",
      button_text_color: "#ffffff",
      secondary_bg_color: "#1a1a1c",
    });
    expect(vars).toEqual({
      "--tg-theme-bg-color": "#0f0f10",
      "--tg-theme-text-color": "#e8e8ec",
      "--tg-theme-button-color": "#2d6df6",
      "--tg-theme-button-text-color": "#ffffff",
      "--tg-theme-secondary-bg-color": "#1a1a1c",
    });
  });

  it("skips undefined params", () => {
    expect(themeCssVars({})).toEqual({});
    expect(themeCssVars({ hint_color: undefined })).toEqual({});
  });

  it("covers all 15 documented theme params", () => {
    const full: Record<string, string> = {};
    for (const key of [
      "bg_color",
      "text_color",
      "hint_color",
      "link_color",
      "button_color",
      "button_text_color",
      "secondary_bg_color",
      "header_bg_color",
      "bottom_bar_bg_color",
      "accent_text_color",
      "section_bg_color",
      "section_header_text_color",
      "section_separator_color",
      "subtitle_text_color",
      "destructive_text_color",
    ]) {
      full[key] = "#000000";
    }
    expect(Object.keys(themeCssVars(full as TelegramThemeParams)).length).toBe(15);
  });
});
