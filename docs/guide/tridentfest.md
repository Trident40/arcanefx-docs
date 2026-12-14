# `tridentfest.lua` Specification

Every Lua resource inside `lua-resources/` must include a `tridentfest.lua` at its root. `arcanefx` evaluates `tridentfest.lua` in a restricted declarative environment to resolve load order, scripts, WebView assets, lazy UI streaming, and exports.

## Complete Example

```lua
runtime 'arcanemp'
lua '5.4'

name 'realm-banking'
author 'TRIDENT • Derivative Gaming'
description 'Gringotts-style vault balance panel and RPC bridge'
version '1.2.0'

dependencies {
  'realm-core',
  'hmp-banking',
}

shared {
  'shared/constants.lua',
  'shared/*.lua',
}

server {
  '@realm-core/shared/utils.lua',
  'server/database.lua',
  'server/**/*.lua',
}

client {
  'client/main.lua',
  'client/ui_bridge.lua',
}

ui 'ui/index.html'
ui_lazy true

assets {
  'ui/styles/*.css',
  'ui/scripts/*.js',
  'ui/images/*.png',
}

exports {
  'formatGalleons',
}

server_exports {
  'getVaultBalance',
  'transferGalleons',
}

client_exports {
  'openBankPanel',
  'closeBankPanel',
}
```

## Directives Reference

| Directive | Accepts | Description |
| --- | --- | --- |
| `runtime` | `'arcanemp'` | Declares the target multiplayer runtime host. |
| `lua` | `'5.4'` | Targets the Lua 5.4 VM embedded by `arcanefx`. |
| `name` | `string` | Unique resource identifier used by `/afx`, `exports`, and `UI`. |
| `author` | `string` | Resource author or studio attribution. |
| `description` | `string` | Human-readable summary shown in `/afx list`. |
| `version` | `string` | Semantic version string. |
| `dependencies` | `table` | Resources that must start before this resource loads. |
| `shared` | `string \| table` | Scripts loaded in both Server and Client VMs before realm-specific files. |
| `server` | `string \| table` | Scripts executed exclusively in the authoritative Server Lua VM. |
| `client` | `string \| table` | Scripts executed exclusively in each player's sandboxed Client Lua VM. |
| `ui` | `string` | Entry HTML document mounted inside the resource's WebView panel. |
| `ui_lazy` | `boolean` | When `true`, defers WebView creation and asset streaming until the UI is first opened or sent data. |
| `assets` | `string \| table` | Static files (CSS, JS, fonts, images) served to the WebView. |
| `exports` | `table` | Function names exported on both Server and Client VMs. |
| `server_exports` | `table` | Function names exported on the Server VM via `exports['name']:fn()`. |
| `client_exports` | `table` | Function names exported on the Client VM via `exports['name']:fn()`. |

## On-Demand WebView Streaming (`ui_lazy true`)

By default, resources declaring `ui 'ui/index.html'` instantiate their WebView immediately when a player joins. For heavy panels—such as multi-tab inventories, auction houses, character creators, or large asset bundles—set `ui_lazy true` in `tridentfest.lua`:

```lua
ui 'ui/index.html'
ui_lazy true

assets {
  'ui/dist/*.js',
  'ui/dist/*.css',
  'ui/icons/**/*.png',
}
```

With `ui_lazy true`:
1. **Zero Join Overhead:** Players do not download WebView assets or allocate browser memory on initial connection.
2. **Automatic Hydration:** The first time Client Lua calls `UI.send(tbl)` or `UI.focus(true, true)`, `arcanefx` streams the cached bundle from server memory, mounts the WebView, and delivers the queued payload once ready.
3. **Ideal for 300-Player Shards:** Keeps join bandwidth and client RAM low while keeping always-visible HUDs eager (`ui_lazy false`).

## Glob Patterns & Cross-Resource Includes

### Wildcard Globs
- `'server/*.lua'` matches all `.lua` files directly inside `server/`, sorted alphabetically.
- `'server/**/*.lua'` matches recursively across nested subdirectories.
- `'ui/**/*'` bundles all nested WebView assets.

### Cross-Resource Includes (`@other-resource/path.lua`)
Prefixing a script path with `@` pulls a file directly from another loaded resource into the current resource's Lua chunk list:

```lua
shared {
  '@realm-lib/shared/math_helpers.lua',
  'shared/config.lua',
}
```

::: info Load-Order Tip
Use `dependencies { 'realm-lib' }` alongside `@realm-lib/...` includes to guarantee the target resource exists on disk and initializes first.
:::
