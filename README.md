# Public npm / Bun Plan: `@tgstack/telegram-client`

- **Source**: `packages/telegram-client`
- **Tier**: 1 (Best standalone candidate)
- **Internal dependencies**: None
- **Peer dependencies**: `svelte` (`^5.0.0`, optional for `./webapp`)

## Why publish
Typed Telegram Mini App `WebApp` client with version gating, alerts, viewport, `initData` recovery, theme vars, mock, and Login Widget loader.

## Publish checklist
- [ ] Add `license` (`Apache-2.0`), `keywords`, `homepage`, and `description` in `tools/publish-prep.mjs`.
- [ ] Copy `packages/telegram-client/README.md` into the staged package.
- [ ] Handle `./webapp` (`webapp.svelte.ts`) cleanly during publish prep (keep `.svelte.ts` or compile with `svelte-package`, while emitting `.js` + `.d.ts` for standard `.ts` subpaths).
- [ ] Set `publishConfig: { "registry": "https://registry.npmjs.org", "access": "public" }`.
- [ ] Verify `bun add` and `npm publish --dry-run`.
