# Installation & `config.json`

`arcanefx` (**ArcaneFX**) runs as a native host resource inside your ArcaneMP server, executing Lua 5.4 VMs on both the authoritative server and sandboxed client—tuned for 300+ concurrent player shards.

## Directory Layout

Install `arcanefx` inside your server's `resources` folder:

```text
server/
└── resources/
    └── arcanefx/
        ├── config.json
        ├── package.json
        ├── src/
        ├── dist/
        ├── definitions/
        │   └── arcanefx.d.lua
        └── lua-resources/
            ├── [core]/
            │   └── realm-hud/
            │       ├── tridentfest.lua
            │       ├── client/main.lua
            │       └── ui/index.html
            └── [gameplay]/
                └── dueling-club/
                    ├── tridentfest.lua
                    ├── shared/config.lua
                    ├── server/main.lua
                    └── client/main.lua
```

::: tip Category Folders
Folders wrapped in square brackets like `[core]` or `[gameplay]` are treated as organizational categories. `arcanefx` scans inside them recursively and loads each folder containing a `tridentfest.lua`.
:::

## Build Steps

Run the TypeScript build inside `server/resources/arcanefx/`:

```bash
npm install
npm run build
```

Then add `arcanefx` to your ArcaneMP `server.json` resource startup list before any resources that depend on it.

## Configuring `config.json`

Create or edit `server/resources/arcanefx/config.json`:

```json
{
  "devMode": true,
  "autoReloadOnSave": true,
  "vmMode": "shared",
  "netRateLimitPerSec": 30,
  "maxExecutionMs": 50,
  "adminAccountIds": [
    "acct_01J9TRIDENTADMIN",
    "acct_01J9DEVBUILDER"
  ],
  "profilerWindowSeconds": 10,
  "showErrorOverlay": true
}
```

### Configuration Options

| Key | Type | Default | Description |
| --- | --- | --- | --- |
| `devMode` | `boolean` | `true` | Enables verbose diagnostics, stack trace details, and the in-game error overlay. |
| `autoReloadOnSave` | `boolean` | `true` | Watches `lua-resources/` for file changes and automatically reloads modified resources. |
| `vmMode` | `'shared' \| 'isolated'` | `'shared'` | Execution topology for Lua resources (see VM Modes below). |
| `netRateLimitPerSec` | `number` | `30` | Maximum inbound `Net.emitServer` and `Net.request` calls accepted per player per second. |
| `maxExecutionMs` | `number` | `50` | Watchdog execution budget per synchronous Lua tick before aborting runaway loops. |
| `adminAccountIds` | `string[]` | `[]` | ArcaneMP account IDs authorized to run `/afx` management commands in-game. |
| `profilerWindowSeconds` | `number` | `10` | Rolling sampling window used by `/afx stats` to compute average and peak tick times. |
| `showErrorOverlay` | `boolean` | `true` | Displays the top-left error alert badge when a `[SERVER]` or `[CLIENT]` script throws. |

## 300-Player High-Concurrency Architecture

### VM Modes: `"shared"` vs `"isolated"`

| Mode | Architecture | Best For |
| --- | --- | --- |
| `"shared"` _(default)_ | Runs all Lua resources inside a single shared Lua 5.4 VM with per-resource `_ENV` sandboxing. | 300-player production shards: minimizes VM memory footprint, avoids cross-VM serialization during `exports`, and keeps GC pauses predictable. |
| `"isolated"` | Spawns an independent Lua 5.4 VM instance per resource. | Strict fault isolation during untrusted third-party script testing or heavy native FFI experiments. |

::: info Per-Resource `_ENV` Isolation in `"shared"` Mode
Even when `"vmMode": "shared"` is active, each resource receives its own isolated `_ENV` table. Global variables declared in `resource-a` cannot leak into `resource-b`, while `exports['resource-a']:fn()` executes with zero serialization overhead.
:::

### Inbound Rate Limiting (`"netRateLimitPerSec": 30`)
At 300 concurrent players, unthrottled client RPC spam can saturate the server event loop. Setting `"netRateLimitPerSec": 30` drops excess `Net.emitServer` / `Net.request` packets per player per second before Lua callbacks run, logging repeat offenders when `devMode` is enabled.

### In-Memory Client Bundle Cache
At server startup and on every `/afx reload`, `arcanefx` pre-compiles and caches each resource's client Lua bundle and WebView asset map directly in RAM. When 300 players join simultaneously after a restart, client scripts stream directly from the in-memory bundle cache with zero disk I/O contention.

::: warning Production Hardening
On live 300-player shards, set `"devMode": false`, `"autoReloadOnSave": false`, `"vmMode": "shared"`, and `"netRateLimitPerSec": 30`.
:::
