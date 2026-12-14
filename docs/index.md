---
layout: home

hero:
  name: ArcaneFX
  text: Lua 5.4 Runtime for ArcaneMP
  tagline: Build Server + Client ArcaneMP resources in Lua 5.4 with live hot-reloading, WebView panels, typed RPCs, and 300-player concurrency — by TRIDENT • Derivative Gaming.
  image:
    src: '/logo.svg'
    alt: 'ArcaneFX Logo'
  actions:
    - theme: brand
      text: Get Started
      link: /guide/installation
    - theme: alt
      text: tridentfest.lua Spec
      link: /guide/tridentfest
    - theme: alt
      text: JS-to-Lua Converter
      link: /guide/js-to-lua

features:
  - title: Clean tridentfest.lua
    details: Declare shared, server, client, UI, ui_lazy streaming, asset globs, dependencies, and cross-resource exports using a concise Lua 5.4 resource definition.
  - title: Live /afx Reload & Profiler
    details: Hot-reload resources on save or via /afx reload without restarting your ArcaneMP server, and inspect per-resource CPU timing with /afx stats.
  - title: UI.* WebView Bridge
    details: Send tables straight to HTML/JS WebViews with UI.send(tbl), stream heavy panels on demand with ui_lazy true, and manage cursor focus with UI.focus().
  - title: Net Events & Spatial RPCs
    details: Trigger awaitable RPCs or spatial proximity dispatches (Net.emitNearby, Net.emitToPlayers) built for 300-player high-concurrency shards.
  - title: Foundations (hmp-*) Ready
    details: Query MySQL, player inventories, banking accounts, spells, and housing seamlessly through the built-in Foundations Lua bridge.
  - title: In-Game Error Overlay
    details: Catch runtime [SERVER] and [CLIENT] Lua stack traces immediately with a non-intrusive corner alert and interactive /afx errors inspector.
---

## Quick Install

1. Clone or unpack `arcanefx` into `server/resources/arcanefx/`.
2. Install dependencies and build the host:

```bash
cd server/resources/arcanefx
npm install
npm run build
```

3. Enable `arcanefx` in your server `resources` list and place your Lua resources inside `lua-resources/`.

```lua
-- lua-resources/[gameplay]/hello-realm/tridentfest.lua
runtime 'arcanemp'
lua '5.4'

name 'hello-realm'
author 'TRIDENT • Derivative Gaming'
version '1.0.0'

server 'server/*.lua'
client 'client/*.lua'
```
