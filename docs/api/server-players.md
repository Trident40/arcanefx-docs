# Players

**Environment:** `Server` · **Lua Receiver:** `Players`

Global player registry for querying and iterating connected players.

## Methods

### `Players:getAll()`

Returns an array-style table of all currently connected players.

```lua
local result = Players:getAll()
```

**Returns:** `table` — List of BasePlayer instances.

### `Players:getById(id)`

Looks up a connected player by their runtime session ID.

```lua
local result = Players:getById(id)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `number` | Required | Session player ID. |

**Returns:** `BasePlayer | nil` — Matching BasePlayer or nil.

### `Players:getByAccountId(accountId)`

Looks up a connected player by their persistent ArcaneMP account ID.

```lua
local result = Players:getByAccountId(accountId)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `accountId` | `string` | Required | Account identifier string. |

**Returns:** `BasePlayer | nil` — Matching BasePlayer or nil.

### `Players:getCount()`

Returns the total number of players currently connected.

```lua
local result = Players:getCount()
```

**Returns:** `number` — Connected player count.

### `Players:getNearby(coords, radius)`

Finds all players within a spherical radius of a world coordinate.

```lua
local result = Players:getNearby(coords, radius)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `coords` | `{ x = number, y = number, z = number }` | Required | Center world coordinates. |
| `radius` | `number` | Required | Search radius in meters. |

**Returns:** `table` — List of nearby BasePlayer instances.

### `Players:getInRadius(origin, radius)`

Finds all players within a spherical radius of a world coordinate (alias of getNearby).

```lua
local result = Players:getInRadius(origin, radius)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `origin` | `{ x = number, y = number, z = number }` | Required | Center coordinate. |
| `radius` | `number` | Required | Search radius in meters. |

**Returns:** `table` — List of nearby BasePlayer instances.

### `Players:broadcastNearby(coords, radius, message, color?)`

Sends a chat message only to players within a spherical radius of a world coordinate. Ideal for proximity chat and local area announcements in 300-player shards.

```lua
Players:broadcastNearby(coords, radius, message, color)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `coords` | `{ x = number, y = number, z = number }` | Required | Center world coordinates. |
| `radius` | `number` | Required | Broadcast radius in meters. |
| `message` | `string` | Required | Text message to deliver. |
| `color` | `{ r = number, g = number, b = number, a = number }` | Optional | Optional RGBA message tint. |
