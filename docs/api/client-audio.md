# Audio

**Environment:** `Client` · **Lua Receiver:** `Audio`

Client-side local audio playback for UI chimes, ambient cues, and spatial sound.

## Methods

### `Audio:play2D(soundName, volume?)`

Plays a 2D UI or feedback sound locally for the client.

```lua
Audio:play2D(soundName, volume)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `soundName` | `string` | Required | Sound asset identifier. |
| `volume` | `number` | Optional | Gain multiplier (0.0 - 1.0). |

### `Audio:play3D(soundName, position, volume?)`

Plays a localized 3D sound at a world position.

```lua
Audio:play3D(soundName, position, volume)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `soundName` | `string` | Required | Sound asset identifier. |
| `position` | `{ x = number, y = number, z = number }` | Required | World coordinates. |
| `volume` | `number` | Optional | Gain multiplier (0.0 - 1.0). |
