/**
 * Safe-area / viewport CSS variables.
 *
 * Ported from yashar pro-panel `src/lib/telegram/viewport.ts` (tested there).
 * Pure module — no WebApp access, safe everywhere; the caller feeds Telegram's
 * viewport fields (see webapp.svelte.ts for the wiring).
 */

export type Insets = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

export type ViewportInput = {
  viewportStableHeight?: number;
  safeArea?: Partial<Insets>;
  contentSafeArea?: Partial<Insets>;
};

export type ViewportVars = {
  "--app-height": string;
  "--safe-top": string;
  "--safe-right": string;
  "--safe-bottom": string;
  "--safe-left": string;
  "--tg-content-top": string;
  "--tg-content-right": string;
  "--tg-content-bottom": string;
  "--tg-content-left": string;
};

function inset(value: number | undefined): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : 0;
}

function px(value: number): string {
  return `${value}px`;
}

function safeMax(value: number, envName: string): string {
  return `max(${px(value)}, env(${envName}, 0px))`;
}

export function viewportCssVars(input: ViewportInput = {}): ViewportVars {
  const height = input.viewportStableHeight;
  const safe = input.safeArea ?? {};
  const content = input.contentSafeArea ?? {};
  return {
    "--app-height": height && height > 0 ? px(height) : "100dvh",
    "--safe-top": safeMax(inset(safe.top), "safe-area-inset-top"),
    "--safe-right": safeMax(inset(safe.right), "safe-area-inset-right"),
    "--safe-bottom": safeMax(inset(safe.bottom), "safe-area-inset-bottom"),
    "--safe-left": safeMax(inset(safe.left), "safe-area-inset-left"),
    "--tg-content-top": px(inset(content.top)),
    "--tg-content-right": px(inset(content.right)),
    "--tg-content-bottom": px(inset(content.bottom)),
    "--tg-content-left": px(inset(content.left)),
  };
}

export function applyViewportVars(el: HTMLElement, vars: ViewportVars): void {
  for (const [name, value] of Object.entries(vars)) {
    el.style.setProperty(name, value);
  }
}

export function clearViewportVars(el: HTMLElement): void {
  for (const name of Object.keys(viewportCssVars()) as Array<keyof ViewportVars>) {
    el.style.removeProperty(name);
  }
}
