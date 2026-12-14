# Input

**Environment:** `Client` · **Lua Receiver:** `Input`

Client keyboard, mouse, and controller input bindings.

## Methods

### `Input:onKeyDown(key, handler)`

Registers a handler when a specific key is pressed down.

```lua
Input:onKeyDown(key, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key code or label (e.g. 'F', 'E', 'Escape', 'F5'). |
| `handler` | `function(...)` | Required | Callback invoked on key press. |

### `Input:onKeyUp(key, handler)`

Registers a handler when a specific key is released.

```lua
Input:onKeyUp(key, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key code or label. |
| `handler` | `function(...)` | Required | Callback invoked on key release. |

### `Input:isKeyPressed(key)`

Checks if a key is currently held down.

```lua
local result = Input:isKeyPressed(key)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `key` | `string` | Required | Key code or label. |

**Returns:** `boolean` — True if pressed.

### `Input:setCursorVisible(visible, lockGameInput?)`

Enables or disables mouse cursor visibility and UI pointer focus.

```lua
Input:setCursorVisible(visible, lockGameInput)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `visible` | `boolean` | Required | True to show the cursor. |
| `lockGameInput` | `boolean` | Optional | True to block gameplay camera rotation while cursor is active. |
