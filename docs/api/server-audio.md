# Audio

**Environment:** `Server` · **Lua Receiver:** `Audio`

Server-side 3D spatial audio emitter and music cue controller.

## Methods

### `Audio:playAtPosition(soundName, position, volume?)`

Plays a 3D spatial sound cue for nearby players in a world.

```lua
Audio:playAtPosition(soundName, position, volume)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `soundName` | `string` | Required | Sound asset key. |
| `position` | `{ x = number, y = number, z = number }` | Required | Emitter coordinates. |
| `volume` | `number` | Optional | Gain multiplier (0.0 - 1.0). |

### `Audio:playForPlayer(player, soundName, volume?)`

Plays a non-positional sound effect directly for a single player.

```lua
Audio:playForPlayer(player, soundName, volume)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `player` | `BasePlayer` | Required | Target player. |
| `soundName` | `string` | Required | Sound asset key. |
| `volume` | `number` | Optional | Gain multiplier (0.0 - 1.0). |
