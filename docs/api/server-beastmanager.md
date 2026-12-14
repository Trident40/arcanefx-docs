# BeastManager

**Environment:** `Server` · **Lua Receiver:** `BeastManager`

Server-side magical beast spawning, behavior, and care manager.

## Methods

### `BeastManager:spawn(species, position, virtualWorld?)`

Spawns a networked magical beast in the world.

::: info Async Execution (`CreateThread`)
This method resolves asynchronously from an ArcaneMP `Promise<Record<string, any>>`. Wrap calls in `CreateThread(function() ... end)` so your resource loop stays non-blocking.
:::

```lua
CreateThread(function()
  local result = BeastManager:spawn(species, position, virtualWorld)
end)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `species` | `string` | Required | Beast species identifier (e.g. 'Hippogriff', 'Niffler', 'Thestral', 'Mooncalf'). |
| `position` | `{ x = number, y = number, z = number }` | Required | World spawn coordinates. |
| `virtualWorld` | `number` | Optional | Optional virtual world ID. |

**Returns:** `table` — Resolves with the spawned beast entity table.

### `BeastManager:despawn(beastId)`

Removes an active beast from the world.

```lua
BeastManager:despawn(beastId)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `beastId` | `number` | Required | Networked beast entity ID. |

### `BeastManager:getAll()`

Lists all active beast entities currently tracked by the server.

```lua
local result = BeastManager:getAll()
```

**Returns:** `table` — Table of active beast handles.
