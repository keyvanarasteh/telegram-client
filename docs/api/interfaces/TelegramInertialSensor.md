[**@tgstack/telegram-client**](../README.md)

***

[@tgstack/telegram-client](../README.md) / TelegramInertialSensor

# Interface: TelegramInertialSensor

Defined in: [types.ts:150](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L150)

Accelerometer / Gyroscope object (Bot API 8.0+).

## Properties

### isStarted

> **isStarted**: `boolean`

Defined in: [types.ts:154](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L154)

***

### x

> **x**: `number`

Defined in: [types.ts:151](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L151)

***

### y

> **y**: `number`

Defined in: [types.ts:152](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L152)

***

### z

> **z**: `number`

Defined in: [types.ts:153](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L153)

## Methods

### start()

> **start**(`paramsOrCallback?`, `callback?`): `void`

Defined in: [types.ts:155](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L155)

#### Parameters

##### paramsOrCallback?

\{ `refresh_rate?`: `number`; \} \| ((`success`) => `void`)

##### callback?

(`success`) => `void`

#### Returns

`void`

***

### stop()

> **stop**(`callback?`): `void`

Defined in: [types.ts:159](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L159)

#### Parameters

##### callback?

(`success`) => `void`

#### Returns

`void`
