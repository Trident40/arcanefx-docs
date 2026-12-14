# StateBag

**Environment:** `Server` · **Lua Receiver:** `stateBag`

Replicated key-value store attached to players, NPCs, beasts, or the global world. Changes made on the server automatically synchronize to connected clients.

## Methods

### `stateBag:get(key)`

Reads a replicated value from the state bag.

```lua
local result = stateBag:get(key)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | State key name. |

**Returns:** `any` — Stored value or nil if unset.

### `stateBag:set(key, value, replicated?)`

Writes a value to the state bag and replicates it to subscribed clients.

```lua
stateBag:set(key, value, replicated)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | State key name. |
| `value` | `any` | Required | Serializable value to store. |
| `replicated` | `boolean` | Optional | Whether to synchronize this key across the network. |

### `stateBag:has(key)`

Checks whether a key exists in this state bag.

```lua
local result = stateBag:has(key)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | State key name. |

**Returns:** `boolean` — True if the key is defined.

### `stateBag:onChange(key, handler)`

Subscribes to changes on a specific state bag key.

```lua
stateBag:onChange(key, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | State key name to watch. |
| `handler` | `function(...)` | Required | Callback receiving the new value and previous value. |
