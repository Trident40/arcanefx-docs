# JS-to-Lua Translation Guide

The official ArcaneMP documentation at [docs.arcane.mp](https://docs.arcane.mp) shows examples in JavaScript and TypeScript. Use this guide and the interactive converter below to translate any ArcaneMP snippet into idiomatic `arcanefx`.

## Interactive Converter

<JsToLuaConverter />

## Key Syntax Differences

### 1. Colon Calls (`:`) vs Dot Calls (`.`)
In `arcanefx`, ArcaneMP objects and class instances use **colon syntax** (`:`) so `self` is passed automatically:

| ArcaneMP JS / TS | `arcanefx` (Lua 5.4) |
| --- | --- |
| `player.sendChat('Hello')` | `player:sendChat('Hello')` |
| `Events.on('playerJoined', fn)` | `Events:on('playerJoined', fn)` |
| `LocalPlayer.getPosition()` | `LocalPlayer:getPosition()` |
| `Spells.cast('Lumos')` | `Spells:cast('Lumos')` |

::: tip Built-in `arcanefx` Modules
Core `arcanefx` helpers (`UI.send`, `Net.on`, `Storage.get`, `Http.get`, `Foundations.core`) are plain module tables and use **dot syntax** (`.`). Cross-resource `exports['res']:fn()` uses colon syntax (`:`).
:::

### 2. Tables Replace Objects and Arrays
- Object literals use `=` instead of `:`: `{ x = 10, y = 20, z = 5 }`
- Arrays are 1-indexed tables: `local list = { 'Lumos', 'Accio', 'Protego' }`
- Iterate lists with `ipairs(list)` and dictionaries with `pairs(dict)`.

### 3. Variables, Equality & Strings
- `const` / `let` becomes `local`
- `!==` becomes `~=`
- `null` / `undefined` becomes `nil`
- String concatenation uses `..` instead of `+` or template literals

### 4. `Promise<T>` and `async` / `await`
Any ArcaneMP method returning a `Promise<T>` yields cleanly inside `CreateThread(function() ... end)` in `arcanefx`:

```lua
CreateThread(function()
  local beast = BeastManager:spawn('Hippogriff', { x = 120, y = -45, z = 30 })
  if beast ~= nil then
    print('Spawned beast:', beast.id)
  end
end)
```
