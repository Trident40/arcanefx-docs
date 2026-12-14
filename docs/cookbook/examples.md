# Cookbook: Full-Stack Lua Examples

Five copy-paste resources built purely with `arcanefx` conventions (`tridentfest.lua`, `UI.*`, `Net.*`, `Storage.*`, and `StateBag`).

---

## 1. Welcome WebView Panel

A complete resource that opens an interactive welcome overlay when the player presses `F3`, using `ui_lazy true` so the panel streams on demand.

```lua
-- tridentfest.lua
runtime 'arcanemp'
lua '5.4'
name 'welcome-panel'
version '1.0.0'

client 'client/main.lua'
ui 'ui/index.html'
ui_lazy true
```

```lua
-- client/main.lua
local open = false

Input:onKeyDown('F3', function()
  open = not open
  UI.focus(open, open)
  UI.send({
    action = 'toggle',
    visible = open,
    playerHealth = LocalPlayer:getHealth(),
  })
end)

UI.on('closePanel', function()
  open = false
  UI.focus(false, false)
  UI.send({ action = 'toggle', visible = false })
end)
```

```html
<!-- ui/index.html -->
<!doctype html>
<html>
  <body style="font-family: sans-serif; color: white;">
    <div id="box" style="display:none; background:#111827; padding:24px; border-radius:10px; max-width:360px;">
      <h3>Welcome to ArcaneMP</h3>
      <p id="hp">Health: --</p>
      <button onclick="window.sendToLua('closePanel')">Close</button>
    </div>
    <script>
      window.addEventListener('message', (e) => {
        if (e.data.action === 'toggle') {
          document.getElementById('box').style.display = e.data.visible ? 'block' : 'none';
          if (e.data.playerHealth !== undefined) {
            document.getElementById('hp').textContent = 'Health: ' + e.data.playerHealth;
          }
        }
      });
    </script>
  </body>
</html>
```

---

## 2. Chat Commands & Admin Healing

Register `/heal` and `/time` commands on the server with `Chat:registerCommand`.

```lua
-- server/admin_commands.lua
Chat:registerCommand('heal', function(player, args)
  local target = player
  if args[1] then
    local lookup = Players:getById(tonumber(args[1]))
    if lookup then target = lookup end
  end

  target:setHealth(100)
  target:sendChat('Your health has been restored.')
end)

Chat:registerCommand('time', function(player, args)
  local hour = tonumber(args[1]) or 12
  local minute = tonumber(args[2]) or 0
  World:setTimeOfDay(hour, minute)
  Chat:broadcast('World clock set to ' .. string.format('%02d:%02d', hour, minute))
end)
```

---

## 3. Persistent `Storage` Warp System

Save and teleport to named server warps backed by sandboxed `Storage`.

```lua
-- server/warps.lua
local function getWarps()
  return Storage.get('warps') or {}
end

Chat:registerCommand('setwarp', function(player, args)
  local warpName = args[1]
  if not warpName then
    player:sendChat('Usage: /setwarp <name>')
    return
  end

  local warps = getWarps()
  warps[warpName] = player:getPosition()
  Storage.set('warps', warps)
  player:sendChat('Saved warp: ' .. warpName)
end)

Chat:registerCommand('warp', function(player, args)
  local warpName = args[1]
  local warps = getWarps()
  local pos = warpName and warps[warpName] or nil

  if not pos then
    player:sendChat('Unknown warp.')
    return
  end

  player:setPosition(pos)
  player:sendChat('Teleported to ' .. warpName)
end)
```

---

## 4. `Net.handle` / `Net.request` Bank Balance UI

Query live Galleon balances safely over a typed RPC and push the result into a WebView.

```lua
-- server/bank_rpc.lua
Net.handle('bank:getBalance', function(player)
  local balance = Foundations.banking.getBalance(player.accountId) or 0
  return {
    accountId = player.accountId,
    galleons = balance,
  }
end)
```

```lua
-- client/bank_ui.lua
Input:onKeyDown('B', function()
  CreateThread(function()
    local data = Net.request('bank:getBalance')
    UI.focus(true, true)
    UI.send({
      action = 'openVault',
      galleons = data.galleons,
    })
  end)
end)

UI.on('closeVault', function()
  UI.focus(false, false)
end)
```

---

## 5. Replicated `StateBag` Sync

Synchronize custom player status (like duel rank or active spell aura) automatically from Server to Clients using `StateBag`.

```lua
-- server/duel_rank.lua
Events:on('playerJoined', function(player)
  player.state:set('duelRank', 'Initiate', true)
end)

Chat:registerCommand('promote', function(player, args)
  local rank = args[1] or 'Champion'
  player.state:set('duelRank', rank, true)
  player:sendChat('Rank updated to ' .. rank)
end)
```

```lua
-- client/duel_rank_listener.lua
LocalPlayer.state:onChange('duelRank', function(newRank, oldRank)
  print('Duel rank changed:', oldRank, '->', newRank)
  UI.send({
    action = 'updateRankBadge',
    rank = newRank,
  })
end)
```
