[**@tgstack/telegram-client**](../README.md)

***

[@tgstack/telegram-client](../README.md) / TelegramLoginOptions

# Interface: TelegramLoginOptions

Defined in: [login-widget.ts:33](https://github.com/keyvanarasteh/telegram-client/blob/master/src/login-widget.ts#L33)

## Properties

### authUrl?

> `optional` **authUrl?**: `string`

Defined in: [login-widget.ts:37](https://github.com/keyvanarasteh/telegram-client/blob/master/src/login-widget.ts#L37)

Redirect flow: Telegram navigates here after auth (wins over `onAuth`).

***

### bot

> **bot**: `string`

Defined in: [login-widget.ts:35](https://github.com/keyvanarasteh/telegram-client/blob/master/src/login-widget.ts#L35)

Bot username owning the widget (without @). Required to render.

***

### cornerRadius?

> `optional` **cornerRadius?**: `number`

Defined in: [login-widget.ts:41](https://github.com/keyvanarasteh/telegram-client/blob/master/src/login-widget.ts#L41)

***

### onAuth?

> `optional` **onAuth?**: (`user`) => `void`

Defined in: [login-widget.ts:39](https://github.com/keyvanarasteh/telegram-client/blob/master/src/login-widget.ts#L39)

Callback flow: invoked with the signed payload the user approved.

#### Parameters

##### user

[`LoginWidgetUser`](LoginWidgetUser.md)

#### Returns

`void`

***

### requestAccess?

> `optional` **requestAccess?**: `"read"` \| `"write"`

Defined in: [login-widget.ts:43](https://github.com/keyvanarasteh/telegram-client/blob/master/src/login-widget.ts#L43)

"write" asks for sending messages; "read" is contact info only.

***

### size?

> `optional` **size?**: `"medium"` \| `"small"` \| `"large"`

Defined in: [login-widget.ts:40](https://github.com/keyvanarasteh/telegram-client/blob/master/src/login-widget.ts#L40)
