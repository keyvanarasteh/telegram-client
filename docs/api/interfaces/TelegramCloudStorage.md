[**@tgstack/telegram-client**](../README.md)

***

[@tgstack/telegram-client](../README.md) / TelegramCloudStorage

# Interface: TelegramCloudStorage

Defined in: [types.ts:110](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L110)

## Methods

### getItem()

> **getItem**(`key`, `callback`): `void`

Defined in: [types.ts:112](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L112)

#### Parameters

##### key

`string`

##### callback

(`error`, `value?`) => `void`

#### Returns

`void`

***

### getKeys()?

> `optional` **getKeys**(`callback`): `void`

Defined in: [types.ts:115](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L115)

Since 7.2 — key list may be truncated by the client.

#### Parameters

##### callback

(`error`, `keys?`) => `void`

#### Returns

`void`

***

### removeItem()

> **removeItem**(`key`, `callback?`): `void`

Defined in: [types.ts:113](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L113)

#### Parameters

##### key

`string`

##### callback?

(`error?`) => `void`

#### Returns

`void`

***

### removeItems()?

> `optional` **removeItems**(`keys`, `callback?`): `void`

Defined in: [types.ts:117](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L117)

Since 7.2.

#### Parameters

##### keys

`string`[]

##### callback?

(`error?`) => `void`

#### Returns

`void`

***

### setItem()

> **setItem**(`key`, `value`, `callback?`): `void`

Defined in: [types.ts:111](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L111)

#### Parameters

##### key

`string`

##### value

`string`

##### callback?

(`error?`) => `void`

#### Returns

`void`
