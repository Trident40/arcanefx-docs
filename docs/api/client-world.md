# World

**Environment:** `Client` · **Lua Receiver:** `World`

Client-side read-only world queries and local environmental helpers.

## Methods

### `World:raycast(start, endPos)`

Performs a raycast from start to end coordinates against world geometry.

```lua
local result = World:raycast(start, endPos)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `start` | `{ x = number, y = number, z = number }` | Required | Ray origin vector. |
| `endPos` | `{ x = number, y = number, z = number }` | Required | Ray destination vector. |

**Returns:** `table | nil` — Hit result table with hit boolean, position, and normal, or nil.

### `World:getTimeOfDay()`

Returns the current client-synchronized time of day.

```lua
local result = World:getTimeOfDay()
```

**Returns:** `table` — Table containing hour and minute.
