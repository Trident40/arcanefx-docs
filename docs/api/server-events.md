# Events

**Environment:** `Server` · **Lua Receiver:** `Events`

Authoritative server event bus for built-in ArcaneMP lifecycle and gameplay hooks.

## Methods

### `Events:on(eventName, handler)`

Registers a listener for a built-in ArcaneMP server event.

```lua
Events:on(eventName, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `eventName` | `string` | Required | Name of the server event (e.g. 'playerJoined', 'playerLeft', 'playerSpawned'). |
| `handler` | `function(...)` | Required | Callback invoked when the event fires. |

### `Events:once(eventName, handler)`

Registers a one-time listener that removes itself after its first invocation.

```lua
Events:once(eventName, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `eventName` | `string` | Required | Name of the server event. |
| `handler` | `function(...)` | Required | Callback invoked once. |

### `Events:off(eventName, handler)`

Removes a previously registered listener from an event.

```lua
Events:off(eventName, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `eventName` | `string` | Required | Name of the server event. |
| `handler` | `function(...)` | Required | Callback reference to unsubscribe. |

### `Events:emit(eventName, ...)`

Emits a server-local event to all listeners within the runtime.

```lua
Events:emit(eventName, ...)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `eventName` | `string` | Required | Event identifier. |
| `...` | `table` | Required | Event payload arguments. |
