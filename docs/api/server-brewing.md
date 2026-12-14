# Brewing

**Environment:** `Server` · **Lua Receiver:** `Brewing`

Server-authoritative potion brewing recipes and cauldron session manager.

## Methods

### `Brewing:registerRecipe(recipeId, config)`

Registers a custom potion recipe on the server.

```lua
Brewing:registerRecipe(recipeId, config)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `recipeId` | `string` | Required | Unique potion recipe identifier. |
| `config` | `table` | Required | Recipe ingredients, brewDurationSeconds, and yield item. |

### `Brewing:startBrew(player, recipeId)`

Starts a brewing timer for a player at a cauldron station.

::: info Async Execution (`CreateThread`)
This method resolves asynchronously from an ArcaneMP `Promise<boolean>`. Wrap calls in `CreateThread(function() ... end)` so your resource loop stays non-blocking.
:::

```lua
CreateThread(function()
  local result = Brewing:startBrew(player, recipeId)
end)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `player` | `BasePlayer` | Required | Player initiating the brew. |
| `recipeId` | `string` | Required | Recipe identifier. |

**Returns:** `boolean` — Resolves true if brewing completed without interruption.
