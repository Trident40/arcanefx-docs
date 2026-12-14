# Camps

**Environment:** `Server` · **Lua Receiver:** `Camps`

Dynamic world camps, enemy encampments, and loot container manager.

## Methods

### `Camps:spawnCamp(campTemplate, position)`

Spawns a dynamic enemy or sanctuary camp at the given position.

```lua
local result = Camps:spawnCamp(campTemplate, position)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `campTemplate` | `string` | Required | Template identifier. |
| `position` | `{ x = number, y = number, z = number }` | Required | World coordinates. |

**Returns:** `string` — Unique camp instance ID.

### `Camps:resetCamp(campId)`

Resets all enemies and loot containers inside an active camp.

```lua
Camps:resetCamp(campId)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `campId` | `string` | Required | Camp instance ID. |

### `Camps:destroyCamp(campId)`

Removes a camp instance and cleans up its entities.

```lua
Camps:destroyCamp(campId)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `campId` | `string` | Required | Camp instance ID. |
