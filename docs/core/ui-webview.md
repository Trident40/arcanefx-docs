# `UI` WebView Panels

`arcanefx` wraps ArcaneMP's client `WebView` lifecycle in a clean, declarative `UI` bridge. Declare `ui 'ui/index.html'` and `assets { ... }` inside `tridentfest.lua`, then communicate seamlessly between Client Lua and your HTML/JS page. For heavy menus or modals, add `ui_lazy true` so the WebView streams on demand instead of at initial player join.

## Client Lua API

### `UI.send(tbl)`
Serializes a Lua table and dispatches it to the resource's WebView window.

```lua
-- client/hud.lua
UI.send({
  action = 'updateVitals',
  health = LocalPlayer:getHealth(),
  mounted = LocalPlayer:isMounted(),
  zone = 'Hogsmeade',
})
```

### `UI.on(action, fn)`
Registers a handler for messages sent from the WebView via `window.sendToLua(action, payload)`.

```lua
-- client/hud.lua
UI.on('purchaseSpell', function(payload, cb)
  print('Player requested spell:', payload.spellId)

  CreateThread(function()
    local result = Net.request('shop:buySpell', { spellId = payload.spellId })
    if cb then
      cb(result)
    end
  end)
end)
```

### `UI.focus(hasFocus, showCursor)`
Controls keyboard focus and mouse cursor visibility for interactive menus.

```lua
-- client/menu.lua
local isOpen = false

Input:onKeyDown('F2', function()
  isOpen = not isOpen
  UI.focus(isOpen, isOpen)
  UI.send({ action = 'setVisible', visible = isOpen })
end)
```

## WebView JavaScript Helpers

Every HTML page loaded via `tridentfest.lua`'s `ui` directive automatically receives two global helper functions:

| Helper | Signature | Description |
| --- | --- | --- |
| `window.getResourceName()` | `() => string` | Returns the current `arcanefx` resource name. |
| `window.sendToLua(action, payload)` | `(string, object?) => Promise<any>` | Sends a JSON action to Client Lua `UI.on(action, fn)` and resolves with the callback return table. |

### Complete WebView Example (`ui/index.html`)

```html
<!doctype html>
<html lang="en">
  <body>
    <div id="panel" style="display: none;">
      <h2 id="title">Realm Menu</h2>
      <button id="buyBtn">Unlock Lumos</button>
      <button id="closeBtn">Close</button>
    </div>

    <script>
      const panel = document.getElementById('panel');

      window.addEventListener('message', (event) => {
        const data = event.data;
        if (data.action === 'setVisible') {
          panel.style.display = data.visible ? 'block' : 'none';
        }
      });

      document.getElementById('buyBtn').addEventListener('click', async () => {
        const res = await window.sendToLua('purchaseSpell', { spellId: 'lumos_maxima' });
        console.log('Lua responded from', window.getResourceName(), res);
      });

      document.getElementById('closeBtn').addEventListener('click', () => {
        window.sendToLua('closeMenu', {});
      });
    </script>
  </body>
</html>
```
