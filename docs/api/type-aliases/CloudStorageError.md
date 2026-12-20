[**@tgstack/telegram-client**](../README.md)

***

[@tgstack/telegram-client](../README.md) / CloudStorageError

# Type Alias: CloudStorageError

> **CloudStorageError** = `unknown`

Defined in: [types.ts:108](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L108)

Telegram's CloudStorage callbacks receive an error that is a string in the
wild (despite typings claiming `Error`), so consumers normalize `unknown`.
