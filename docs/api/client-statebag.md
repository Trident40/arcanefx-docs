# StateBag

**Environment:** `Client` · **Lua Receiver:** `stateBag`

Client-side read/observe view of a replicated entity StateBag.

## Methods

### `stateBag:get(key)`

Reads a replicated state value from the entity's bag.

```lua
local result = stateBag:get(key)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | State key name. |

**Returns:** `any` — Stored value or nil.

### `stateBag:onChange(key, handler)`

Registers a local change listener for a replicated state key.

```lua
stateBag:onChange(key, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | State key name. |
| `handler` | `function(...)` | Required | Callback receiving the new value and previous value. |
