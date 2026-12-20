[**@tgstack/telegram-client**](../README.md)

***

[@tgstack/telegram-client](../README.md) / haptic

# Variable: haptic

> `const` **haptic**: `object`

Defined in: [alerts.ts:64](https://github.com/keyvanarasteh/telegram-client/blob/master/src/alerts.ts#L64)

Safe haptic feedback — no-ops when unsupported or outside Telegram.

## Type Declaration

### impact

> **impact**: (`style`) => `void`

#### Parameters

##### style?

[`HapticImpactStyle`](../type-aliases/HapticImpactStyle.md) = `"light"`

#### Returns

`void`

### notification

> **notification**: (`type`) => `void`

#### Parameters

##### type

[`HapticNotificationType`](../type-aliases/HapticNotificationType.md)

#### Returns

`void`

### selection

> **selection**: () => `void`

#### Returns

`void`
