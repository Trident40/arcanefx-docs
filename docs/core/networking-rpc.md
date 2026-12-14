# `Net` Events & RPCs

`arcanefx` provides a high-level `Net` module on both Server and Client VMs for safe event messaging, spatial proximity dispatch, and awaitable request/response Remote Procedure Calls (RPCs).

## Fire-and-Forget Events

### Server → Client (`Net.emitClient` & `Net.broadcast`)

```lua
-- server/announcements.lua
Events:on('playerJoined', function(player)
  -- Send only to the joining player
  Net.emitClient(player, 'realm:welcome', {
    motd = 'Welcome to the ArcaneMP Lua shard!',
    doubleXp = true,
  })

  -- Broadcast to every connected player
  Net.broadcast('realm:playerCount', {
    count = Players:getCount(),
  })
end)
```

### Spatial & Targeted Dispatch (300-Player Concurrency)

On high-concurrency shards with 300+ players, avoid broadcasting world effects or local chat globally. Use spatial proximity helpers to deliver packets only to nearby players:

- `Net.emitNearby(coords, radius, eventName, ...)`: Emits a networked event strictly to players within `radius` meters of `coords`.
- `Net.emitToPlayers(playersTable, eventName, ...)`: Emits an event to an explicit array-style table of `BasePlayer` instances (e.g., party or duel participants).
- `Players.getNearby(coords, radius)`: Queries all `BasePlayer` instances within `radius` meters of `coords`.
- `Players.broadcastNearby(coords, radius, message, color?)`: Sends a localized chat message only to players within `radius` meters of `coords`.

```lua
-- server/duel_fx.lua
Net.on('duel:castExplosion', function(player, payload)
  local origin = player:getPosition()

  -- Notify only spectators and duelists within 45 meters
  Net.emitNearby(origin, 45.0, 'duel:playExplosionFx', {
    casterId = player.id,
    coords = origin,
    spell = payload.spell,
  })

  -- Announce in local proximity chat
  Players.broadcastNearby(origin, 45.0, player:getName() .. ' triggered an arcane shockwave!')
end)

-- Target an explicit squad or guild table
local squad = Players.getNearby({ x = 120, y = -80, z = 34 }, 25.0)
Net.emitToPlayers(squad, 'squad:syncObjective', { stage = 2 })
```

### Client → Server (`Net.emitServer`)

```lua
-- client/actions.lua
Input:onKeyDown('G', function()
  Net.emitServer('realm:waveEmote', {
    position = LocalPlayer:getPosition(),
  })
end)
```

### Listening with `Net.on(eventName, handler)`

On the **Server**, the first argument passed to your handler is always the sending `BasePlayer`. Inbound `Net.emitServer` and `Net.request` calls are guarded by `config.json`'s `"netRateLimitPerSec": 30` setting:

```lua
-- server/actions.lua
Net.on('realm:waveEmote', function(player, payload)
  print(player:getName() .. ' waved near x=' .. tostring(payload.position.x))
end)
```

On the **Client**, your handler receives the payload directly:

```lua
-- client/announcements.lua
Net.on('realm:welcome', function(payload)
  UI.send({ action = 'showBanner', text = payload.motd })
end)
```

## Request / Response RPCs (`Net.handle` & `Net.request`)

When the Client needs data back from the Server (such as inventory items, vault balances, or permissions), register an RPC handler with `Net.handle` on the Server and call `Net.request` inside `CreateThread` on the Client.

### Server Handler (`Net.handle`)

```lua
-- server/profile_rpc.lua
Net.handle('profile:getSummary', function(player, args)
  local balance = Foundations.banking.getBalance(player.accountId)
  return {
    ok = true,
    name = player:getName(),
    galleons = balance or 0,
  }
end)
```

### Client Caller (`Net.request`)

```lua
-- client/profile_ui.lua
UI.on('fetchProfile', function(_, sendResponse)
  CreateThread(function()
    local summary = Net.request('profile:getSummary', { includeGear = true })
    sendResponse(summary)
  end)
end)
```

::: warning Security Rule
Always validate `player` permissions and sanitize every argument inside `Net.on` and `Net.handle` callbacks on the Server. Never trust currency amounts, item IDs, or coordinates sent from the Client without verification.
:::
