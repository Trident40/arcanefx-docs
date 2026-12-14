# Net

**Environment:** `Server` · **Lua Receiver:** `Net`

High-concurrency server-to-client networking and RPC bridge provided by arcanefx. Includes spatial proximity dispatch and targeted player batching for 300-player shards.

## Methods

### `Net.on(eventName, handler)`

Registers a server listener for a client-triggered event (subject to config.json netRateLimitPerSec).

```lua
Net.on(eventName, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `eventName` | `string` | Required | Event identifier. |
| `handler` | `function(...)` | Required | Callback receiving the sending BasePlayer and payload arguments. |

### `Net.handle(rpcName, handler)`

Registers a request/response RPC handler callable from clients via Net.request().

```lua
Net.handle(rpcName, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `rpcName` | `string` | Required | RPC identifier. |
| `handler` | `function(...)` | Required | Callback returning a JSON-serializable response table. |

### `Net.emitClient(player, eventName, ...)`

Emits a networked event to a single target player.

```lua
Net.emitClient(player, eventName, ...)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `player` | `BasePlayer` | Required | Target BasePlayer instance. |
| `eventName` | `string` | Required | Event identifier. |
| `...` | `table` | Required | Event payload arguments. |

### `Net.emitNearby(coords, radius, eventName, ...)`

Emits a networked event only to players within a spatial radius of world coordinates. Avoids unnecessary network fan-out on 300-player servers.

```lua
Net.emitNearby(coords, radius, eventName, ...)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `coords` | `{ x = number, y = number, z = number }` | Required | Origin world coordinates. |
| `radius` | `number` | Required | Delivery radius in meters. |
| `eventName` | `string` | Required | Event identifier. |
| `...` | `table` | Required | Event payload arguments. |

### `Net.emitToPlayers(playersTable, eventName, ...)`

Emits a networked event to an explicit array-style table of BasePlayer instances.

```lua
Net.emitToPlayers(playersTable, eventName, ...)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `playersTable` | `table` | Required | List of target BasePlayer instances. |
| `eventName` | `string` | Required | Event identifier. |
| `...` | `table` | Required | Event payload arguments. |

### `Net.broadcast(eventName, ...)`

Broadcasts a networked event to every connected player on the server.

```lua
Net.broadcast(eventName, ...)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `eventName` | `string` | Required | Event identifier. |
| `...` | `table` | Required | Event payload arguments. |
