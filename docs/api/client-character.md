# Character

**Environment:** `Client` · **Lua Receiver:** `Character`

Client character appearance, outfit presets, and animation playback API.

## Methods

### `Character:applyAppearance(appearance)`

Applies a visual outfit preset or gear table to the local character.

::: info Async Execution (`CreateThread`)
This method resolves asynchronously from an ArcaneMP `Promise<boolean>`. Wrap calls in `CreateThread(function() ... end)` so your resource loop stays non-blocking.
:::

```lua
CreateThread(function()
  local result = Character:applyAppearance(appearance)
end)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `appearance` | `table` | Required | Table of appearance slot keys and asset IDs. |

**Returns:** `boolean` — Resolves true when assets finish streaming.

### `Character:playMontage(montageId, blendInSeconds?)`

Plays an animation montage on the local character mesh.

```lua
Character:playMontage(montageId, blendInSeconds)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `montageId` | `string` | Required | Animation asset identifier. |
| `blendInSeconds` | `number` | Optional | Blend-in duration. |

### `Character:stopMontage(blendOutSeconds?)`

Stops any currently playing scripted montage.

```lua
Character:stopMontage(blendOutSeconds)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `blendOutSeconds` | `number` | Optional | Blend-out duration. |
