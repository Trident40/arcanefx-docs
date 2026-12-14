# Camera

**Environment:** `Client` · **Lua Receiver:** `Camera`

Client camera manipulation, cinematic interpolation, and raycast helpers.

## Methods

### `Camera:getPosition()`

Returns the current active camera world position.

```lua
local result = Camera:getPosition()
```

**Returns:** `{ x = number, y = number, z = number }` — Camera 3D position vector.

### `Camera:getForwardVector()`

Returns the normalized forward direction vector of the active camera.

```lua
local result = Camera:getForwardVector()
```

**Returns:** `{ x = number, y = number, z = number }` — Forward unit vector.

### `Camera:setScriptedView(position, lookAt, blendSeconds?)`

Transitions to a scripted cinematic camera at the specified position and target.

::: info Async Execution (`CreateThread`)
This method resolves asynchronously from an ArcaneMP `Promise<void>`. Wrap calls in `CreateThread(function() ... end)` so your resource loop stays non-blocking.
:::

```lua
CreateThread(function()
  Camera:setScriptedView(position, lookAt, blendSeconds)
end)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `position` | `{ x = number, y = number, z = number }` | Required | Camera placement coordinates. |
| `lookAt` | `{ x = number, y = number, z = number }` | Required | Target coordinates the camera faces. |
| `blendSeconds` | `number` | Optional | Smooth blend duration in seconds. |

**Returns:** `nil` — Resolves once the camera blend finishes.

### `Camera:resetToGameplay(blendSeconds?)`

Restores control back to the default gameplay follow camera.

```lua
Camera:resetToGameplay(blendSeconds)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `blendSeconds` | `number` | Optional | Smooth blend duration in seconds. |

### `Camera:shake(intensity, durationSeconds)`

Triggers a screen shake impulse on the local camera.

```lua
Camera:shake(intensity, durationSeconds)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `intensity` | `number` | Required | Shake strength (0.1 - 2.0). |
| `durationSeconds` | `number` | Required | Duration in seconds. |
