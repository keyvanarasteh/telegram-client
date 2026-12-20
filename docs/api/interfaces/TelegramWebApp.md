[**@tgstack/telegram-client**](../README.md)

***

[@tgstack/telegram-client](../README.md) / TelegramWebApp

# Interface: TelegramWebApp

Defined in: [types.ts:180](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L180)

## Properties

### Accelerometer?

> `optional` **Accelerometer?**: [`TelegramInertialSensor`](TelegramInertialSensor.md)

Defined in: [types.ts:214](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L214)

***

### BackButton?

> `optional` **BackButton?**: [`TelegramBackButton`](TelegramBackButton.md)

Defined in: [types.ts:205](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L205)

***

### backgroundColor?

> `optional` **backgroundColor?**: `string`

Defined in: [types.ts:202](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L202)

***

### BiometricManager?

> `optional` **BiometricManager?**: [`TelegramBiometric`](TelegramBiometric.md)

Defined in: [types.ts:209](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L209)

***

### bottomBarColor?

> `optional` **bottomBarColor?**: `string`

Defined in: [types.ts:203](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L203)

***

### CloudStorage?

> `optional` **CloudStorage?**: [`TelegramCloudStorage`](TelegramCloudStorage.md)

Defined in: [types.ts:208](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L208)

***

### colorScheme

> **colorScheme**: `"light"` \| `"dark"`

Defined in: [types.ts:195](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L195)

***

### Gyroscope?

> `optional` **Gyroscope?**: [`TelegramInertialSensor`](TelegramInertialSensor.md)

Defined in: [types.ts:215](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L215)

***

### HapticFeedback?

> `optional` **HapticFeedback?**: [`TelegramHaptic`](TelegramHaptic.md)

Defined in: [types.ts:204](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L204)

***

### headerColor?

> `optional` **headerColor?**: `string`

Defined in: [types.ts:201](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L201)

***

### initData

> **initData**: `string`

Defined in: [types.ts:181](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L181)

***

### initDataUnsafe

> **initDataUnsafe**: `object`

Defined in: [types.ts:182](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L182)

#### auth\_date?

> `optional` **auth\_date?**: `number`

#### can\_send\_after?

> `optional` **can\_send\_after?**: `number`

#### chat\_instance?

> `optional` **chat\_instance?**: `string`

#### chat\_type?

> `optional` **chat\_type?**: `"sender"` \| `"private"` \| `"group"` \| `"supergroup"`

#### hash?

> `optional` **hash?**: `string`

#### receiver?

> `optional` **receiver?**: [`TelegramUser`](TelegramUser.md)

#### signature?

> `optional` **signature?**: `string`

#### start\_param?

> `optional` **start\_param?**: `string`

#### user?

> `optional` **user?**: [`TelegramUser`](TelegramUser.md)

***

### isActive

> **isActive**: `boolean`

Defined in: [types.ts:200](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L200)

***

### isExpanded

> **isExpanded**: `boolean`

Defined in: [types.ts:199](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L199)

***

### isFullscreen?

> `optional` **isFullscreen?**: `boolean`

Defined in: [types.ts:211](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L211)

Bot API 8.0+ — fullscreen mode.

***

### MainButton?

> `optional` **MainButton?**: [`TelegramMainButton`](TelegramMainButton.md)

Defined in: [types.ts:206](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L206)

***

### platform

> **platform**: `string`

Defined in: [types.ts:194](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L194)

***

### SettingsButton?

> `optional` **SettingsButton?**: [`TelegramSettingsButton`](TelegramSettingsButton.md)

Defined in: [types.ts:207](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L207)

***

### themeParams

> **themeParams**: [`TelegramThemeParams`](TelegramThemeParams.md)

Defined in: [types.ts:196](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L196)

***

### version

> **version**: `string`

Defined in: [types.ts:193](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L193)

***

### viewportHeight

> **viewportHeight**: `number`

Defined in: [types.ts:197](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L197)

***

### viewportStableHeight

> **viewportStableHeight**: `number`

Defined in: [types.ts:198](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L198)

## Methods

### close()

> **close**(): `void`

Defined in: [types.ts:218](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L218)

#### Returns

`void`

***

### closeScanQrPopup()

> **closeScanQrPopup**(): `void`

Defined in: [types.ts:237](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L237)

#### Returns

`void`

***

### disableClosingConfirmation()

> **disableClosingConfirmation**(): `void`

Defined in: [types.ts:232](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L232)

#### Returns

`void`

***

### enableClosingConfirmation()

> **enableClosingConfirmation**(): `void`

Defined in: [types.ts:231](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L231)

#### Returns

`void`

***

### exitFullscreen()?

> `optional` **exitFullscreen**(): `void`

Defined in: [types.ts:213](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L213)

#### Returns

`void`

***

### expand()

> **expand**(): `void`

Defined in: [types.ts:217](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L217)

#### Returns

`void`

***

### offEvent()

> **offEvent**(`event`, `handler`): `void`

Defined in: [types.ts:220](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L220)

#### Parameters

##### event

[`TelegramEventType`](../type-aliases/TelegramEventType.md)

##### handler

() => `void`

#### Returns

`void`

***

### onEvent()

> **onEvent**(`event`, `handler`): `void`

Defined in: [types.ts:219](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L219)

#### Parameters

##### event

[`TelegramEventType`](../type-aliases/TelegramEventType.md)

##### handler

() => `void`

#### Returns

`void`

***

### openInvoice()

> **openInvoice**(`url`, `callback?`): `void`

Defined in: [types.ts:224](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L224)

#### Parameters

##### url

`string`

##### callback?

(`status`, `payload?`) => `void`

#### Returns

`void`

***

### openLink()

> **openLink**(`url`, `options?`): `void`

Defined in: [types.ts:222](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L222)

#### Parameters

##### url

`string`

##### options?

###### try_instant_view?

`boolean`

#### Returns

`void`

***

### openTelegramLink()

> **openTelegramLink**(`url`): `void`

Defined in: [types.ts:223](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L223)

#### Parameters

##### url

`string`

#### Returns

`void`

***

### ready()

> **ready**(): `void`

Defined in: [types.ts:216](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L216)

#### Returns

`void`

***

### requestContact()?

> `optional` **requestContact**(`callback?`): `void`

Defined in: [types.ts:239](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L239)

#### Parameters

##### callback?

(`granted`) => `void`

#### Returns

`void`

***

### requestFullscreen()?

> `optional` **requestFullscreen**(): `void`

Defined in: [types.ts:212](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L212)

#### Returns

`void`

***

### requestWriteAccess()?

> `optional` **requestWriteAccess**(`callback?`): `void`

Defined in: [types.ts:238](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L238)

#### Parameters

##### callback?

(`granted`) => `void`

#### Returns

`void`

***

### sendData()

> **sendData**(`data`): `void`

Defined in: [types.ts:221](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L221)

#### Parameters

##### data

`string`

#### Returns

`void`

***

### setBackgroundColor()

> **setBackgroundColor**(`color`): `void`

Defined in: [types.ts:229](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L229)

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setBottomBarColor()?

> `optional` **setBottomBarColor**(`color`): `void`

Defined in: [types.ts:230](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L230)

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setHeaderColor()

> **setHeaderColor**(`color`): `void`

Defined in: [types.ts:228](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L228)

#### Parameters

##### color

`string`

#### Returns

`void`

***

### showAlert()

> **showAlert**(`message`, `callback?`): `void`

Defined in: [types.ts:225](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L225)

#### Parameters

##### message

`string`

##### callback?

() => `void`

#### Returns

`void`

***

### showConfirm()

> **showConfirm**(`message`, `callback?`): `void`

Defined in: [types.ts:226](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L226)

#### Parameters

##### message

`string`

##### callback?

(`confirmed`) => `void`

#### Returns

`void`

***

### showPopup()

> **showPopup**(`params`, `callback?`): `void`

Defined in: [types.ts:227](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L227)

#### Parameters

##### params

[`TelegramPopupParams`](TelegramPopupParams.md)

##### callback?

(`buttonId?`) => `void`

#### Returns

`void`

***

### showScanQrPopup()

> **showScanQrPopup**(`params`, `callback?`): `void`

Defined in: [types.ts:233](https://github.com/keyvanarasteh/telegram-client/blob/master/src/types.ts#L233)

#### Parameters

##### params

###### text?

`string`

##### callback?

(`text`) => `boolean` \| `void`

#### Returns

`void`
