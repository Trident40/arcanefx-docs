# In-Game Error Overlay

When `devMode` and `showErrorOverlay` are enabled in `config.json`, `arcanefx` captures unhandled Lua runtime exceptions across both realms and surfaces them immediately in-game.

## Top-Left Corner Alert

Whenever an uncaught error occurs in either a Server or Client Lua script, authorized administrators see a compact alert indicator in the top-left corner of the screen:

- **Realm Badge:** Clearly tagged as `[SERVER]` or `[CLIENT]` so you immediately know which VM threw.
- **Resource & File:** Shows the exact resource name, Lua file path, and line number.
- **Error Count:** Increments if multiple exceptions fire during a reload cycle.

## Interactive `/afx errors` Inspector

Run `/afx errors` in chat to open the full interactive stack trace overlay:

```text
[SERVER] Error in resource 'dueling-club' (server/match.lua:74)
attempt to index a nil value (local 'challenger')
stack traceback:
    server/match.lua:74: in function 'startDuel'
    server/commands.lua:19: in function <server/commands.lua:12>
    [Lua Host]: in function 'xpcall'
```

From the inspector panel you can:
1. Filter errors by **All**, **Server**, or **Client**.
2. Copy the formatted stack trace directly to your clipboard.
3. Trigger a one-click **Reload Resource** after fixing the line in your editor.
4. Click **Clear Errors** (or run `/afx clearerrors`) once resolved.

## Defensive Patterns with `pcall`

For expected failure boundaries (such as decoding external HTTP JSON or validating user input), wrap calls in `pcall`:

```lua
local ok, decoded = pcall(json.decode, rawBody)
if not ok then
  print('[realm-weather] Invalid JSON payload: ' .. tostring(decoded))
  return
end
```
