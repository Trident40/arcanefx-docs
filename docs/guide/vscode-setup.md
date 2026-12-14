# VS Code Autocomplete Setup

Get full IntelliSense, parameter type hints, hover documentation, and diagnostic checks in Visual Studio Code using the **Lua Language Server** (`sumneko.lua`).

## Step 1: Install the Extension

Install **Lua** (`sumneko.lua`) from the VS Code Marketplace.

## Step 2: Add `.luarc.json`

Create a `.luarc.json` file inside your `lua-resources/` directory (or workspace root) pointing `workspace.library` to `arcanefx/definitions`:

```json
{
  "$schema": "https://raw.githubusercontent.com/LuaLS/vscode-lua/master/setting/schema.json",
  "runtime.version": "Lua 5.4",
  "workspace.library": [
    "../definitions"
  ],
  "workspace.ignoreDir": [
    ".git",
    "node_modules",
    "ui"
  ],
  "diagnostics.globals": [
    "runtime",
    "lua",
    "name",
    "author",
    "description",
    "version",
    "dependencies",
    "shared",
    "server",
    "client",
    "ui",
    "ui_lazy",
    "assets",
    "exports",
    "server_exports",
    "client_exports",
    "UI",
    "Net",
    "Foundations",
    "Storage",
    "Http",
    "CreateThread",
    "Wait",
    "SetTimeout",
    "ClearTimeout",
    "Events",
    "Players",
    "World",
    "Chat",
    "CharacterManager",
    "BeastManager",
    "Zones",
    "Arenas",
    "Camps",
    "Brewing",
    "Audio",
    "LocalPlayer",
    "Camera",
    "Input",
    "WebView",
    "Spells",
    "Character"
  ]
}
```

## Step 3: Verify `definitions/arcanefx.d.lua`

`arcanefx` ships with `definitions/arcanefx.d.lua` containing LuaLS `---@meta`, `---@class`, and `---@param` annotations for every core API and ArcaneMP binding.

```lua
---@meta

---@class Vector3
---@field x number
---@field y number
---@field z number

---@class BasePlayer
---@field id number
---@field accountId string
local BasePlayer = {}

---@param message string
---@param color? Color
function BasePlayer:sendChat(message, color) end
```

Once saved, hovering over `player:sendChat(...)`, `Net.handle(...)`, or `Foundations.banking` in VS Code immediately displays signatures and descriptions.
