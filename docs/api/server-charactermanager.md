# CharacterManager

**Environment:** `Server` · **Lua Receiver:** `CharacterManager`

Server-side NPC and companion character spawning and lifecycle manager.

## Methods

### `CharacterManager:spawn(archetype, position, virtualWorld?)`

Spawns a networked NPC character at the specified world coordinates.

::: info Async Execution (`CreateThread`)
This method resolves asynchronously from an ArcaneMP `Promise<Record<string, any>>`. Wrap calls in `CreateThread(function() ... end)` so your resource loop stays non-blocking.
:::

```lua
CreateThread(function()
  local result = CharacterManager:spawn(archetype, position, virtualWorld)
end)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `archetype` | `string` | Required | Character archetype or preset ID. |
| `position` | `{ x = number, y = number, z = number }` | Required | Spawn coordinates. |
| `virtualWorld` | `number` | Optional | Optional virtual world ID. |

**Returns:** `table` — Resolves with the spawned character handle table.

### `CharacterManager:despawn(entityId)`

Despawns an active networked NPC by its entity ID.

```lua
CharacterManager:despawn(entityId)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `entityId` | `number` | Required | Networked character entity ID. |

### `CharacterManager:moveTo(entityId, target, speed?)`

Moves an NPC toward a target world coordinate.

```lua
CharacterManager:moveTo(entityId, target, speed)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `entityId` | `number` | Required | Networked character entity ID. |
| `target` | `{ x = number, y = number, z = number }` | Required | Destination coordinates. |
| `speed` | `number` | Optional | Movement speed multiplier. |
