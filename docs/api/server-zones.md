# Zones

**Environment:** `Server` · **Lua Receiver:** `Zones`

Spatial trigger volumes and protected sanctuary zone manager.

## Methods

### `Zones:createSphere(zoneId, center, radius, options?)`

Creates a named spherical or box trigger zone in the world.

```lua
Zones:createSphere(zoneId, center, radius, options)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `zoneId` | `string` | Required | Unique zone identifier. |
| `center` | `{ x = number, y = number, z = number }` | Required | Zone center coordinates. |
| `radius` | `number` | Required | Trigger radius in meters. |
| `options` | `table` | Optional | Optional flags (e.g. safeZone, virtualWorld). |

### `Zones:remove(zoneId)`

Removes an existing zone by ID.

```lua
Zones:remove(zoneId)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `zoneId` | `string` | Required | Zone identifier to delete. |

### `Zones:onEnter(zoneId, handler)`

Registers a callback when a player enters a zone.

```lua
Zones:onEnter(zoneId, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `zoneId` | `string` | Required | Zone identifier. |
| `handler` | `function(...)` | Required | Callback receiving the entering player. |

### `Zones:onExit(zoneId, handler)`

Registers a callback when a player exits a zone.

```lua
Zones:onExit(zoneId, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `zoneId` | `string` | Required | Zone identifier. |
| `handler` | `function(...)` | Required | Callback receiving the exiting player. |
