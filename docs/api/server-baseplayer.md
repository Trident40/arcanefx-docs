# BasePlayer

**Environment:** `Server` · **Lua Receiver:** `player`

Authoritative server representation of a connected player.

## Properties

| Property | Lua Type | Access | Description |
| --- | --- | --- | --- |
| `player.id` | `number` | read-only | Unique runtime session identifier for this player. |
| `player.accountId` | `string` | read-only | Persistent ArcaneMP account identifier. |
| `player.state` | `StateBag` | read-only | Replicated key-value state bag bound to this player entity. |

## Methods

### `player:getName()`

Returns the player's current display name.

```lua
local result = player:getName()
```

**Returns:** `string` — Player display name.

### `player:getPosition()`

Returns the player's current world coordinates.

```lua
local result = player:getPosition()
```

**Returns:** `{ x = number, y = number, z = number }` — Current 3D position vector.

### `player:setPosition(position, rotation?)`

Teleports the player to the specified world position.

```lua
player:setPosition(position, rotation)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `position` | `{ x = number, y = number, z = number }` | Required | Target world coordinates. |
| `rotation` | `{ x = number, y = number, z = number }` | Optional | Optional facing rotation vector. |

### `player:getHealth()`

Returns the player's current health points.

```lua
local result = player:getHealth()
```

**Returns:** `number` — Health value.

### `player:setHealth(amount)`

Sets the player's health points on the server.

```lua
player:setHealth(amount)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `amount` | `number` | Required | Target health amount. |

### `player:setVirtualWorld(worldId)`

Moves the player into a specific virtual world routing bucket.

```lua
player:setVirtualWorld(worldId)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `worldId` | `number` | Required | Virtual world ID (0 is the default public world). |

### `player:getVirtualWorld()`

Returns the player's active virtual world ID.

```lua
local result = player:getVirtualWorld()
```

**Returns:** `number` — Virtual world number.

### `player:sendChat(message, color?)`

Sends a private chat message directly to this player.

```lua
player:sendChat(message, color)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `message` | `string` | Required | Text message to display. |
| `color` | `{ r = number, g = number, b = number, a = number }` | Optional | Optional RGBA message tint. |

### `player:emitClient(eventName, ...)`

Emits an ArcaneMP runtime event specifically to this player's client.

```lua
player:emitClient(eventName, ...)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `eventName` | `string` | Required | Event identifier. |
| `...` | `table` | Required | Arguments passed to the client listener. |

### `player:kick(reason)`

Disconnects the player from the server with a visible reason message.

```lua
player:kick(reason)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `reason` | `string` | Required | Reason displayed on the disconnect screen. |

### `player:saveProfile()`

Persists the player's current character appearance and position snapshot.

::: info Async Execution (`CreateThread`)
This method resolves asynchronously from an ArcaneMP `Promise<boolean>`. Wrap calls in `CreateThread(function() ... end)` so your resource loop stays non-blocking.
:::

```lua
CreateThread(function()
  local result = player:saveProfile()
end)
```

**Returns:** `boolean` — Resolves true when saved to server storage.
