[**@tgstack/telegram-client**](../README.md)

***

[@tgstack/telegram-client](../README.md) / InitDataSources

# Type Alias: InitDataSources

> **InitDataSources** = `object`

Defined in: [init-data.ts:13](https://github.com/keyvanarasteh/telegram-client/blob/master/src/init-data.ts#L13)

SPA initData recovery.

Ported from yashar pro-panel `src/lib/telegram/init-data.ts` (tested there).

Telegram injects Mini App launch params as `#tgWebAppData=...` (and stores
them in sessionStorage once telegram-web-app.js has run). SPA routers and
HTTP redirects can drop that hash before the app reads it — so auth must
read every source the official script itself uses, plus a snapshot taken
at boot (`persistTelegramHash`).

## Properties

### hash?

> `optional` **hash?**: `string`

Defined in: [init-data.ts:15](https://github.com/keyvanarasteh/telegram-client/blob/master/src/init-data.ts#L15)

***

### navigationUrl?

> `optional` **navigationUrl?**: `string`

Defined in: [init-data.ts:17](https://github.com/keyvanarasteh/telegram-client/blob/master/src/init-data.ts#L17)

***

### search?

> `optional` **search?**: `string`

Defined in: [init-data.ts:16](https://github.com/keyvanarasteh/telegram-client/blob/master/src/init-data.ts#L16)

***

### session?

> `optional` **session?**: `Record`\<`string`, `string` \| `null` \| `undefined`\>

Defined in: [init-data.ts:18](https://github.com/keyvanarasteh/telegram-client/blob/master/src/init-data.ts#L18)

***

### webAppInitData?

> `optional` **webAppInitData?**: `string`

Defined in: [init-data.ts:14](https://github.com/keyvanarasteh/telegram-client/blob/master/src/init-data.ts#L14)
