# World

**Environment:** `Server` · **Lua Receiver:** `World`

Global world simulation controller for time, weather, virtual worlds, and environmental effects.

## Methods

### `World:setTimeOfDay(hour, minute)`

Sets the synchronized in-game clock time.

```lua
World:setTimeOfDay(hour, minute)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `hour` | `number` | Required | Hour of day (0-23). |
| `minute` | `number` | Required | Minute of hour (0-59). |

### `World:getTimeOfDay()`

Returns the current in-game hour and minute table.

```lua
local result = World:getTimeOfDay()
```

**Returns:** `table` — Table containing hour and minute fields.

### `World:setWeather(preset, transitionSeconds?)`

Changes the active synchronized weather preset across the world.

```lua
World:setWeather(preset, transitionSeconds)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `preset` | `string` | Required | Weather preset identifier (e.g. 'Clear', 'Rain', 'Storm', 'Snow', 'Fog'). |
| `transitionSeconds` | `number` | Optional | Blend duration in seconds. |

### `World:setSeason(season)`

Sets the active calendar season across the realm.

```lua
World:setSeason(season)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `season` | `string` | Required | Season name ('Spring', 'Summer', 'Autumn', 'Winter'). |

### `World:playEffect(effectName, position, virtualWorld?)`

Triggers a synchronized visual particle effect at a world position.

```lua
World:playEffect(effectName, position, virtualWorld)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `effectName` | `string` | Required | Effect asset identifier. |
| `position` | `{ x = number, y = number, z = number }` | Required | World coordinates. |
| `virtualWorld` | `number` | Optional | Optional virtual world ID. |
