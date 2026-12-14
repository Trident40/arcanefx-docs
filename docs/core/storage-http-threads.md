# `Storage`, `Http`, `CreateThread`, & `exports`

Beyond ArcaneMP's world APIs, `arcanefx` provides sandboxed persistence, asynchronous HTTP requests, cooperative coroutines, timers, and cross-resource exports.

## Sandboxed `Storage` (Server)

Each resource gets an isolated key-value JSON store scoped strictly to its own resource name—no SQL setup required for lightweight persistence.

```lua
-- Save a Lua table
Storage.set('realm_config', {
  taxRate = 0.05,
  arenaOpen = true,
})

-- Read back with fallback
local cfg = Storage.get('realm_config') or { taxRate = 0.05, arenaOpen = false }

-- Delete a key
Storage.delete('temporary_flag')
```

## Asynchronous `Http` (Server)

Perform outbound HTTP calls inside `CreateThread` without blocking the server tick:

```lua
CreateThread(function()
  local res = Http.post('https://example.internal/hooks/realm-events', {
    headers = { ['Content-Type'] = 'application/json' },
    body = json.encode({
      event = 'server_started',
      players = Players:getCount(),
    }),
  })

  if res.status >= 200 and res.status < 300 then
    print('Webhook delivered:', res.status)
  else
    print('Webhook failed:', res.status, res.body)
  end
end)
```

Available helpers: `Http.get(url, options?)` and `Http.post(url, options?)`.

## Threads & Timers (`CreateThread`, `Wait`, `SetTimeout`)

### `CreateThread(fn)` & `Wait(ms)`
Spawns a managed Lua coroutine tied to the resource's lifecycle. When a resource stops or reloads, all active threads and timers are cancelled automatically.

```lua
CreateThread(function()
  while true do
    local players = Players:getAll()
    print('Active players:', #players)
    Wait(30000) -- yields for 30 seconds without blocking
  end
end)
```

### `SetTimeout(ms, fn)` & `ClearTimeout(id)`

```lua
local timerId = SetTimeout(5000, function()
  Chat:broadcast('Arena gates open in 5 seconds!')
end)

-- Cancel if match aborted early:
-- ClearTimeout(timerId)
```

## Cross-Resource `exports`

Expose functions in `tridentfest.lua` using `exports`, `server_exports`, or `client_exports`:

```lua
-- In resource 'realm-economy' (server/main.lua)
function addPoints(accountId, amount)
  local current = Storage.get('pts_' .. accountId) or 0
  Storage.set('pts_' .. accountId, current + amount)
  return current + amount
end
```

Call exported functions from any other resource in the same realm:

```lua
-- In resource 'dueling-club' (server/match.lua)
local newTotal = exports['realm-economy']:addPoints(winner.accountId, 50)
winner:sendChat('You earned 50 points! Total: ' .. tostring(newTotal))
```
