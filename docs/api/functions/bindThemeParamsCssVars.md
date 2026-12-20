[**@tgstack/telegram-client**](../README.md)

***

[@tgstack/telegram-client](../README.md) / bindThemeParamsCssVars

# Function: bindThemeParamsCssVars()

> **bindThemeParamsCssVars**(`el?`): () => `void`

Defined in: [theme.ts:43](https://github.com/keyvanarasteh/telegram-client/blob/master/src/theme.ts#L43)

Applies theme CSS vars to `el` (default: documentElement) and re-applies on
`themeChanged`. Returns an unbind function. No-ops (returns a noop) outside
Telegram / without a DOM.

## Parameters

### el?

`HTMLElement`

## Returns

() => `void`
