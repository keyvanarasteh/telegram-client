[**@tgstack/telegram-client**](../README.md)

***

[@tgstack/telegram-client](../README.md) / TelegramBiometric

# Interface: TelegramBiometric

Defined in: [types.ts:125](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L125)

BiometricManager surface per the official docs. Telegram's webapp.js
accepts the callback either as the first argument or after `params`,
hence the `paramsOrCallback` overloads.

## Properties

### biometricType

> **biometricType**: `"finger"` \| `"face"` \| `"unknown"`

Defined in: [types.ts:128](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L128)

***

### deviceId

> **deviceId**: `string`

Defined in: [types.ts:132](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L132)

***

### isAccessGranted

> **isAccessGranted**: `boolean`

Defined in: [types.ts:130](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L130)

***

### isAccessRequested

> **isAccessRequested**: `boolean`

Defined in: [types.ts:129](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L129)

***

### isBiometricAvailable

> **isBiometricAvailable**: `boolean`

Defined in: [types.ts:127](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L127)

***

### isBiometricTokenSaved

> **isBiometricTokenSaved**: `boolean`

Defined in: [types.ts:131](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L131)

***

### isInited

> **isInited**: `boolean`

Defined in: [types.ts:126](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L126)

## Methods

### authenticate()

> **authenticate**(`paramsOrCallback?`, `callback?`): `void`

Defined in: [types.ts:138](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L138)

#### Parameters

##### paramsOrCallback?

\{ `reason?`: `string`; \} \| ((`success`, `token?`) => `void`)

##### callback?

(`success`, `token?`) => `void`

#### Returns

`void`

***

### init()

> **init**(`paramsOrCallback?`, `callback?`): `void`

Defined in: [types.ts:133](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L133)

#### Parameters

##### paramsOrCallback?

\{ `reason?`: `string`; \} \| (() => `void`)

##### callback?

() => `void`

#### Returns

`void`

***

### openSettings()

> **openSettings**(): `void`

Defined in: [types.ts:146](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L146)

#### Returns

`void`

***

### requestAccess()

> **requestAccess**(`paramsOrCallback?`, `callback?`): `void`

Defined in: [types.ts:134](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L134)

#### Parameters

##### paramsOrCallback?

\{ `reason?`: `string`; \} \| ((`granted`) => `void`)

##### callback?

(`granted`) => `void`

#### Returns

`void`

***

### updateBiometricToken()

> **updateBiometricToken**(`tokenOrCallback?`, `callback?`): `void`

Defined in: [types.ts:142](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L142)

#### Parameters

##### tokenOrCallback?

`string` \| ((`updated`) => `void`)

##### callback?

(`updated`) => `void`

#### Returns

`void`
