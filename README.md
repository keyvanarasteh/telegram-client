<p align="center">
  <img src="assets/cover.png" alt="@tgstack/telegram-client" width="100%" />
</p>
<!-- COVER_IMAGE_PROMPT: Apple-style minimalist product hero cover (16:9, 1600x900) on a clean #F5F5F7 off-white background: centered bold tight-tracked SF Pro sans-serif title "@tgstack/telegram-client" in #1D1D1F with subtle #86868B subtitle "Typed Mini App WebApp client", and below it a sleek minimalist vector smartphone silhouette with clean safe-area inset guides and a #0071E3 Apple blue accent pill, generous whitespace -->

# @tgstack/telegram-client

[![PR checks](https://github.com/keyvanarasteh/telegram-client/actions/workflows/pr.yml/badge.svg)](https://github.com/keyvanarasteh/telegram-client/actions/workflows/pr.yml)
[![Publish](https://github.com/keyvanarasteh/telegram-client/actions/workflows/publish.yml/badge.svg)](https://github.com/keyvanarasteh/telegram-client/actions/workflows/publish.yml)
[![npm](https://img.shields.io/npm/v/@tgstack/telegram-client.svg)](https://www.npmjs.com/package/@tgstack/telegram-client)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![GitHub](https://img.shields.io/github/stars/keyvanarasteh/telegram-client?style=flat)](https://github.com/keyvanarasteh/telegram-client)

Typed Telegram Mini App WebApp client: version gating, safe alerts, viewport CSS vars, initData recovery, theme binding, dev mock, and Login Widget loader.

## Why

Calling window.Telegram.WebApp directly leads to runtime crashes on older Telegram clients, lost initData on SPA redirects, and missing types. @tgstack/telegram-client wraps the WebApp surface with version-gated helpers, dev mocks, and zero runtime dependencies.

## Install

```bash
bun add @tgstack/telegram-client
# or
npm install @tgstack/telegram-client
```

## Abilities

| Module / Feature | Description |
| --- | --- |
| `./version` | Version table, isVersionSupported, isMethodSupported, isInTelegram |
| `./alerts` | Safe showAlert, showConfirm, showPopup, and haptic feedback |
| `./viewport & ./theme` | Safe-area/viewport CSS variables and Telegram theme binding |
| `./init-data` | SPA #tgWebAppData recovery, persistence, and wait-for-init |
| `./mock & ./webapp` | In-browser dev mock + optional Svelte 5 runes WebApp store |

## Development

```bash
bun install
bun run typecheck
bun run test
bun run build
```

## Publishing

```bash
npm login
npm publish --access public
```

Or trigger the **Publish Package** GitHub Actions workflow (`.github/workflows/publish.yml`) with npm Trusted Publishing (OIDC) or `NPM_TOKEN`.

## License

Apache-2.0 License. See [LICENSE](LICENSE).
