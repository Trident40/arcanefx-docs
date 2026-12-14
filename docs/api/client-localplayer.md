# LocalPlayer

**Environment:** `Client` · **Lua Receiver:** `LocalPlayer`

Local client player controller for position, movement, HUD, and local state.

## Methods

### `LocalPlayer:getPosition()`

Returns the local player's current world position.

```lua
local result = LocalPlayer:getPosition()
```

**Returns:** `{ x = number, y = number, z = number }` — 3D world position vector.

### `LocalPlayer:getRotation()`

Returns the local player's current facing rotation in Euler degrees.

```lua
local result = LocalPlayer:getRotation()
```

**Returns:** `{ x = number, y = number, z = number }` — Euler rotation vector.

### `LocalPlayer:getHealth()`

Returns the local player's current health points.

```lua
local result = LocalPlayer:getHealth()
```

**Returns:** `number` — Health number.

### `LocalPlayer:isMounted()`

Checks whether the local player is currently mounted on a broom or beast.

```lua
local result = LocalPlayer:isMounted()
```

**Returns:** `boolean` — True if mounted.

### `LocalPlayer:setHudVisible(visible)`

Toggles visibility of the native game HUD layers.

```lua
LocalPlayer:setHudVisible(visible)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `visible` | `boolean` | Required | Whether the game HUD should be shown. |

### `LocalPlayer:setControlsFrozen(frozen)`

Freezes or unfreezes local player movement controls.

```lua
LocalPlayer:setControlsFrozen(frozen)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `frozen` | `boolean` | Required | True to lock character movement. |
