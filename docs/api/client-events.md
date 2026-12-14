# Events

**Environment:** `Client` · **Lua Receiver:** `Events`

Client-side event bus for ArcaneMP engine events and server-to-client dispatches.

## Methods

### `Events:on(eventName, handler)`

Subscribes to a client runtime or server-dispatched event.

```lua
Events:on(eventName, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `eventName` | `string` | Required | Event identifier. |
| `handler` | `function(...)` | Required | Callback invoked when the event triggers. |

### `Events:once(eventName, handler)`

Subscribes to an event for a single invocation.

```lua
Events:once(eventName, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `eventName` | `string` | Required | Event identifier. |
| `handler` | `function(...)` | Required | Callback invoked once. |

### `Events:off(eventName, handler)`

Unsubscribes a listener from a client event.

```lua
Events:off(eventName, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `eventName` | `string` | Required | Event identifier. |
| `handler` | `function(...)` | Required | Callback reference to remove. |

### `Events:emit(eventName, ...)`

Emits a client-local event inside the client sandbox.

```lua
Events:emit(eventName, ...)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `eventName` | `string` | Required | Event identifier. |
| `...` | `table` | Required | Event payload arguments. |
