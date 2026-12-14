# Arenas

**Environment:** `Server` · **Lua Receiver:** `Arenas`

Instanced dueling arena and wave combat encounter manager.

## Methods

### `Arenas:createMatch(arenaId, participants, options?)`

Creates an instanced arena match inside an isolated virtual world.

::: info Async Execution (`CreateThread`)
This method resolves asynchronously from an ArcaneMP `Promise<Record<string, any>>`. Wrap calls in `CreateThread(function() ... end)` so your resource loop stays non-blocking.
:::

```lua
CreateThread(function()
  local result = Arenas:createMatch(arenaId, participants, options)
end)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `arenaId` | `string` | Required | Arena template identifier. |
| `participants` | `table` | Required | List of participating BasePlayer instances. |
| `options` | `table` | Optional | Match configuration (rounds, wager, ruleset). |

**Returns:** `table` — Resolves with the created arena instance table.

### `Arenas:endMatch(matchId, winner?)`

Ends an active arena match and restores players to the main world.

```lua
Arenas:endMatch(matchId, winner)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `matchId` | `string` | Required | Active match identifier. |
| `winner` | `BasePlayer` | Optional | Optional winning player. |
