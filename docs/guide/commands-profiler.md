# `/afx` Commands & Profiler

`arcanefx` ships with built-in slash commands and a server console command interface for managing Lua resources and diagnosing performance bottlenecks in real time.

## Command Reference

Permissions are governed by `adminAccountIds` in `config.json` (or unrestricted when run directly from the server terminal).

| Command | Arguments | Description |
| --- | --- | --- |
| `/afx start` | `<resource>` | Starts a stopped Lua resource and executes its Server + Client entrypoints. |
| `/afx stop` | `<resource>` | Gracefully unloads a running resource, cleans up timers/events, and destroys its WebView. |
| `/afx reload` | `<resource>` | Stops, re-reads `tridentfest.lua` and Lua files from disk, rebuilds the in-memory client bundle cache, and restarts the resource live. |
| `/afx list` | _none_ | Displays every discovered resource, its version, load state, and script counts. |
| `/afx stats` | `[resource]` | Opens or prints the live CPU execution profiler (VM mode, avg ms, peak ms, memory KB, event rate, and rate-limit drops). |
| `/afx errors` | `[resource]` | Opens the interactive Error Overlay inspector showing recent `[SERVER]` and `[CLIENT]` traces. |
| `/afx clearerrors` | `[resource]` | Clears stored runtime errors and dismisses the corner error alert badge. |

## File-Watcher Auto-Reload & In-Memory Cache

When `"autoReloadOnSave": true` is active in `config.json`:

1. Edit and save any `.lua`, `.html`, `.css`, or `.js` file inside `lua-resources/<resource>/`.
2. `arcanefx` debounces rapid editor saves (`150ms`), refreshes the **in-memory client bundle cache** in RAM, and triggers a hot-reload for only the modified resource.
3. Server state listeners, `Net.on` handlers, timers, and WebView panels from the previous instance are disposed automatically before the fresh instance boots.

::: tip Zero-Restart UI & 300-Player Cache Sync
Saving `ui/index.html` or `ui/styles.css` updates the in-memory bundle cache once and pushes the refreshed bundle to connected clients without touching disk per player.
:::

## Interpreting `/afx stats`

Running `/afx stats` prints the active `vmMode` (`shared` with `_ENV` isolation or `isolated`) and per-resource metrics over `profilerWindowSeconds`:

```text
VM Mode: shared (_ENV isolated) | Net Rate Limit: 30/s | Client Cache: 18 bundles (4.2 MB RAM)

Resource            State     Avg Tick   Peak Tick   Memory      Events/s   RateDrops
-------------------------------------------------------------------------------------
realm-core          RUNNING   0.14 ms    0.82 ms     1,420 KB    48         0
dueling-club        RUNNING   0.41 ms    2.95 ms     2,110 KB    412        3
ambient-beasts      RUNNING   1.85 ms    9.40 ms     3,880 KB    890        0
```

## Optimization Tips for 300 Players

- **Use `"vmMode": "shared"`:** Keeps all resources in one Lua 5.4 VM with isolated `_ENV` tables so memory scales linearly without duplicate VM overhead.
- **Use spatial dispatch:** Replace `Net.broadcast` with `Net.emitNearby(coords, radius, ...)` or `Net.emitToPlayers(playersTable, ...)`, and use `Players.broadcastNearby` for proximity chat.
- **Mark heavy UIs `ui_lazy true`:** Stream non-essential WebViews on demand in `tridentfest.lua` rather than pushing every panel at initial player join.
- **Tune `netRateLimitPerSec`:** Keep `"netRateLimitPerSec": 30` (or lower for casual RP shards) to guard server ticks against client packet bursts.
- **Avoid tight `0ms` loops:** Inside `CreateThread`, sleep with `Wait(250)` or `Wait(1000)` for proximity checks instead of running every frame.
