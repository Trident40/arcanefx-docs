# Chat

**Environment:** `Server` · **Lua Receiver:** `Chat`

Server-side chat broadcast and command registration utilities.

## Methods

### `Chat:broadcast(payload)`

Broadcasts a formatted chat message to all connected players.

```lua
Chat:broadcast(payload)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `payload` | `string | table` | Required | Message text or structured chat payload table. |

### `Chat:sendToWorld(worldId, message, color?)`

Sends a message to all players inside a specific virtual world.

```lua
Chat:sendToWorld(worldId, message, color)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `worldId` | `number` | Required | Target virtual world ID. |
| `message` | `string` | Required | Text to deliver. |
| `color` | `{ r = number, g = number, b = number, a = number }` | Optional | Optional RGBA tint. |

### `Chat:registerCommand(command, handler)`

Registers a server-side slash command handler.

```lua
Chat:registerCommand(command, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `command` | `string` | Required | Command name without leading slash. |
| `handler` | `function(...)` | Required | Callback receiving the invoking player and argument list. |
