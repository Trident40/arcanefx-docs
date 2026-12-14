# Spells

**Environment:** `Client` · **Lua Receiver:** `Spells`

Client-side spellcasting triggers, cooldown queries, and slot assignments.

## Methods

### `Spells:cast(spellName, target?)`

Casts a spell from the local player toward an optional world target coordinate.

```lua
Spells:cast(spellName, target)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `spellName` | `string` | Required | Spell identifier (e.g. 'Lumos', 'Accio', 'Protego', 'Expelliarmus'). |
| `target` | `{ x = number, y = number, z = number }` | Optional | Optional target world coordinates. |

### `Spells:getCooldown(spellName)`

Checks whether a spell is currently on cooldown.

```lua
local result = Spells:getCooldown(spellName)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `spellName` | `string` | Required | Spell identifier. |

**Returns:** `number` — Remaining cooldown in seconds (0 if ready).

### `Spells:equipToSlot(slotIndex, spellName)`

Assigns a spell to one of the player's four quick-cast spell diamond slots.

```lua
Spells:equipToSlot(slotIndex, spellName)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `slotIndex` | `number` | Required | Slot index from 1 to 4. |
| `spellName` | `string` | Required | Spell identifier. |

### `Spells:onCast(handler)`

Registers a listener fired whenever the local player casts a spell.

```lua
Spells:onCast(handler)
```

| Parameter | Lua Type | Required | Description |
| --- | --- | --- | --- |
| `handler` | `function(...)` | Required | Callback receiving spellName and target position. |
