[**@tgstack/telegram-client**](../README.md)

***

[@tgstack/telegram-client](../README.md) / loginWidgetDataFromQuery

# Function: loginWidgetDataFromQuery()

> **loginWidgetDataFromQuery**(`query`): `Record`\<`string`, `unknown`\> \| `null`

Defined in: [login-widget.ts:110](https://github.com/keyvanarasteh/telegram-client/blob/master/src/login-widget.ts#L110)

The redirect-mode landing: extracts the widget payload out of the query
string Telegram appended to your `authUrl`. Null when there is no `hash`
(i.e. this navigation was not a widget callback). The result is UNVERIFIED
data — run it through the server-side `verifyLoginWidgetData` before use.

## Parameters

### query

`string`

## Returns

`Record`\<`string`, `unknown`\> \| `null`
