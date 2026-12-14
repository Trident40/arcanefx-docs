# WebView

**Environment:** `Client` · **Lua Receiver:** `WebView`

Low-level ArcaneMP WebView panel manager (wrapped cleanly by arcanefx's UI.* bridge).

## Methods

### `WebView:create(url, options?)`

Creates an HTML/JS WebView overlay panel from a resource file path or URL.

::: info Async Execution (`CreateThread`)
This method resolves asynchronously from an ArcaneMP `Promise<Record<string, any>>`. Wrap calls in `CreateThread(function() ... end)` so your resource loop stays non-blocking.
:::

```lua
CreateThread(function()
  local result = WebView:create(url, options)
end)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `url` | `string` | Required | Relative resource URI (e.g. 'ui/index.html') or HTTPS URL. |
| `options` | `table` | Optional | Optional width, height, and transparency settings. |

**Returns:** `table` — Resolves with the created WebView handle.

### `WebView:emit(eventName, payload)`

Emits a structured message event into the WebView JavaScript context.

```lua
WebView:emit(eventName, payload)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `eventName` | `string` | Required | Event name listened for inside the WebView. |
| `payload` | `table` | Required | JSON-serializable table payload. |

### `WebView:on(eventName, handler)`

Registers a callback for messages posted from the WebView page.

```lua
WebView:on(eventName, handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `eventName` | `string` | Required | Action identifier sent from the page. |
| `handler` | `function(...)` | Required | Callback receiving the payload table. |

### `WebView:setVisible(visible)`

Shows or hides the WebView surface.

```lua
WebView:setVisible(visible)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `visible` | `boolean` | Required | True to display the WebView. |

### `WebView:destroy()`

Destroys the WebView instance and frees browser memory.

```lua
WebView:destroy()
```
