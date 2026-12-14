# `Foundations` (`hmp-*`) Bridge

`arcanefx` includes a native `Foundations` module that bridges ArcaneMP's modular `hmp-*` ecosystem directly into Server Lua scripts—removing the need to hand-roll raw cross-resource plumbing for MySQL, core accounts, inventories, banking, spells, and housing.

## Submodules Overview

| Namespace | Backing Package | Purpose |
| --- | --- | --- |
| `Foundations.mysql` | Database driver | Parameterized SQL queries, inserts, and transactions. |
| `Foundations.core` | `hmp-core` | Character profiles, permissions, metadata, and session state. |
| `Foundations.inventory` | `hmp-inventory` | Item additions, removals, weight checks, and slot queries. |
| `Foundations.banking` | `hmp-banking` | Vault balances, deposits, withdrawals, and player transfers. |
| `Foundations.spells` | `hmp-spells` | Learned spells, mastery flags, and loadout unlocks. |
| `Foundations.houses` | `hmp-houses` | Player house affiliation, common rooms, and house points. |

## `Foundations.mysql`

All SQL operations use parameterized placeholders (`?`) and yield cleanly inside `CreateThread`:

```lua
CreateThread(function()
  local rows = Foundations.mysql.query(
    'SELECT id, warp_name, x, y, z FROM player_warps WHERE account_id = ?',
    { player.accountId }
  )

  for _, row in ipairs(rows) do
    print('Warp:', row.warp_name, row.x, row.y, row.z)
  end
end)
```

## `Foundations.core` & `Foundations.houses`

```lua
Events:on('playerJoined', function(player)
  CreateThread(function()
    local charData = Foundations.core.getCharacter(player.id)
    local house = Foundations.houses.getPlayerHouse(player.accountId)

    player:sendChat('Welcome back, ' .. charData.fullName .. ' (' .. tostring(house) .. ')')
  end)
end)
```

## `Foundations.inventory` & `Foundations.banking`

```lua
Net.handle('apothecary:buyPotion', function(player, payload)
  local price = 25
  local balance = Foundations.banking.getBalance(player.accountId)

  if balance < price then
    return { ok = false, error = 'Insufficient Galleons' }
  end

  local paid = Foundations.banking.withdraw(player.accountId, price, 'Apothecary Purchase')
  if not paid then
    return { ok = false, error = 'Transaction declined' }
  end

  Foundations.inventory.addItem(player.id, 'wiggenweld_potion', 1)
  return { ok = true, newBalance = balance - price }
end)
```

## `Foundations.spells`

```lua
-- Unlock a spell and notify the client
Foundations.spells.grantSpell(player.id, 'ExpectoPatronum')
player:sendChat('You have learned Expecto Patronum!')
```
