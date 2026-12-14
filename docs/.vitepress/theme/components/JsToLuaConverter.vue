<script setup lang="ts">
import { computed, ref } from 'vue';

interface Preset {
  id: string;
  label: string;
  code: string;
}

const presets: Preset[] = [
  {
    id: 'join',
    label: 'Player Join & Chat',
    code: `import { Events, Chat } from '@arcane-mp/server';

Events.on('playerJoined', (player) => {
  const name = player.getName();
  const spawn = { x: -120.5, y: 452.0, z: 88.2 };

  player.setPosition(spawn);
  player.sendChat(\`Welcome, \${name}!\`);
  Chat.broadcast({ sender: 'Realm', message: \`\${name} joined.\` });
});`,
  },
  {
    id: 'async',
    label: 'Async Beast Spawn',
    code: `async function spawnGuardian(pos) {
  const beast = await BeastManager.spawn('Hippogriff', pos);
  if (beast !== null && beast !== undefined) {
    beast.setHealth(500);
    World.playEffect('arcane_burst', pos);
  }
  return beast;
}`,
  },
  {
    id: 'client',
    label: 'Client Input & Spells',
    code: `Input.onKeyDown('F', () => {
  const pos = LocalPlayer.getPosition();
  const dir = Camera.getForwardVector();
  const target = { x: pos.x + dir.x * 15, y: pos.y + dir.y * 15, z: pos.z + dir.z * 15 };
  Spells.cast('Lumos', target);
});`,
  },
];

const jsInput = ref(presets[0].code);
const copied = ref(false);

function convertJsToLua(source: string): string {
  if (!source.trim()) return '-- Paste ArcaneMP JS/TS snippet on the left.';

  let lines = source.replace(/\r\n/g, '\n').split('\n');
  lines = lines.filter((l) => !/^\s*import\s+/.test(l));
  while (lines.length && !lines[0].trim()) lines.shift();

  const dotNamespaces = new Set(['UI', 'Net', 'Storage', 'Http', 'Foundations', 'math', 'table', 'string', 'os', 'json']);
  const out: string[] = [];
  let wrappedThread = false;
  let insideAsync = false;
  let asyncDepth = 0;

  const transformExpr = (expr: string): string => {
    let s = expr;
    s = s.replace(/`([^`]*)`/g, (_, inner: string) => {
      if (!inner.includes('${')) return `'${inner}'`;
      const parts: string[] = [];
      let last = 0;
      const re = /\$\{([^}]+)\}/g;
      let m: RegExpExecArray | null;
      while ((m = re.exec(inner)) !== null) {
        if (m.index > last) parts.push(`'${inner.slice(last, m.index)}'`);
        parts.push(`tostring(${m[1].trim()})`);
        last = m.index + m[0].length;
      }
      if (last < inner.length) parts.push(`'${inner.slice(last)}'`);
      return parts.join(' .. ');
    });
    s = s.replace(/!==/g, '~=').replace(/!=/g, '~=').replace(/===/g, '==');
    s = s.replace(/\bundefined\b|\bnull\b/g, 'nil');
    s = s.replace(/&&/g, 'and').replace(/\|\|/g, 'or').replace(/!(?!=)/g, 'not ');
    s = s.replace(/\bconsole\.(log|warn|error|info)\s*\(/g, 'print(');
    s = s.replace(/\bawait\s+/g, '');
    s = s.replace(/([{,]\s*)([A-Za-z_][A-Za-z0-9_]*)\s*:\s*/g, '$1$2 = ');
    s = s.replace(/\b([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)\s*\(/g, (_, obj, method) => {
      if (dotNamespaces.has(obj)) return `${obj}.${method}(`;
      if (obj === 'Math') return `math.${method}(`;
      return `${obj}:${method}(`;
    });
    s = s.replace(/\)\.([A-Za-z_][A-Za-z0-9_]*)\s*\(/g, '):$1(');
    return s.replace(/;\s*$/, '');
  };

  for (const line of lines) {
    const indent = (line.match(/^(\s*)/) ?? ['', ''])[1];
    let trimmed = line.trim();
    if (!trimmed) { out.push(''); continue; }
    if (trimmed.startsWith('//')) { out.push(`${indent}--${trimmed.slice(2)}`); continue; }

    const hasAwait = /\bawait\b/.test(trimmed);
    const asyncFn = trimmed.match(/^(?:export\s+)?async\s+function\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)\s*\{?$/);
    if (asyncFn) {
      out.push(`${indent}local function ${asyncFn[1]}(${asyncFn[2].replace(/:\s*[^,)]+/g, '').trim()})`);
      out.push(`${indent}  CreateThread(function()`);
      insideAsync = true;
      asyncDepth = 1;
      wrappedThread = true;
      continue;
    }

    const fn = trimmed.match(/^(?:export\s+)?function\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)\s*\{?$/);
    if (fn) {
      out.push(`${indent}local function ${fn[1]}(${fn[2].replace(/:\s*[^,)]+/g, '').trim()})`);
      continue;
    }

    const ifM = trimmed.match(/^if\s*\((.+)\)\s*\{$/);
    if (ifM) { out.push(`${indent}if ${transformExpr(ifM[1])} then`); continue; }

    const elifM = trimmed.match(/^\}?\s*else\s+if\s*\((.+)\)\s*\{$/);
    if (elifM) { out.push(`${indent}elseif ${transformExpr(elifM[1])} then`); continue; }

    if (/^\}?\s*else\s*\{$/.test(trimmed)) { out.push(`${indent}else`); continue; }

    trimmed = trimmed.replace(/\(([^)]*)\)\s*=>\s*\{$/, (_, p: string) => `function(${p.replace(/:\s*[^,)]+/g, '').trim()})`);
    trimmed = trimmed.replace(/\b([A-Za-z_][A-Za-z0-9_]*)\s*=>\s*\{$/, 'function($1)');

    if (/^\}\);?$/.test(trimmed)) {
      if (insideAsync) {
        asyncDepth--;
        if (asyncDepth === 0) {
          out.push(`${indent}  end)`);
          out.push(`${indent}end`);
          insideAsync = false;
          continue;
        }
      }
      out.push(`${indent}end)`);
      continue;
    }

    if (trimmed === '}') {
      if (insideAsync) {
        asyncDepth--;
        if (asyncDepth <= 0) {
          out.push(`${indent}  end)`);
          out.push(`${indent}end`);
          insideAsync = false;
          continue;
        }
      }
      out.push(`${indent}end`);
      continue;
    }

    if (insideAsync && (trimmed.endsWith('{') || trimmed.endsWith('=> {'))) asyncDepth++;
    trimmed = trimmed.replace(/^(?:export\s+)?(?:const|let|var)\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s*:[^=]+)?\s*=\s*/, 'local $1 = ');
    const transformed = transformExpr(trimmed);

    if (hasAwait && !insideAsync) {
      out.push(`${indent}CreateThread(function()`);
      out.push(`${indent}  ${transformed}`);
      out.push(`${indent}end)`);
      wrappedThread = true;
    } else {
      out.push(`${indent}${insideAsync ? '  ' : ''}${transformed}`);
    }
  }

  if (wrappedThread) {
    out.unshift('-- Wrapped await calls inside CreateThread() for non-blocking execution\n');
  }
  return out.join('\n');
}

const luaOutput = computed(() => convertJsToLua(jsInput.value));

async function copyLua() {
  await navigator.clipboard.writeText(luaOutput.value);
  copied.value = true;
  setTimeout(() => { copied.value = false; }, 1600);
}
</script>

<template>
  <div class="converter-shell">
    <div class="converter-toolbar">
      <div class="preset-group">
        <button
          v-for="p in presets"
          :key="p.id"
          type="button"
          class="preset-btn"
          @click="jsInput = p.code"
        >
          {{ p.label }}
        </button>
      </div>
      <button type="button" class="copy-btn" @click="copyLua">
        {{ copied ? 'Copied Lua' : 'Copy Lua' }}
      </button>
    </div>

    <div class="converter-grid">
      <div class="pane">
        <div class="pane-label">ArcaneMP JS / TS</div>
        <textarea v-model="jsInput" spellcheck="false" class="code-area" />
      </div>
      <div class="pane">
        <div class="pane-label">arcanefx (Lua 5.4)</div>
        <pre class="code-output"><code>{{ luaOutput }}</code></pre>
      </div>
    </div>
  </div>
</template>

<style scoped>
.converter-shell {
  margin: 1.5rem 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}
.converter-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--vp-c-divider);
}
.preset-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.preset-btn,
.copy-btn {
  padding: 0.375rem 0.75rem;
  font-size: 0.8125rem;
  font-weight: 500;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
}
.preset-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.copy-btn {
  background: linear-gradient(135deg, #06b6d4 0%, #7c3aed 100%);
  border-color: rgba(34, 211, 238, 0.35);
  color: #ffffff;
}
.copy-btn:hover {
  background: linear-gradient(135deg, #22d3ee 0%, #8b5cf6 100%);
}
.converter-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}
.pane {
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--vp-c-divider);
}
.pane:last-child {
  border-right: none;
}
.pane-label {
  padding: 0.5rem 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  border-bottom: 1px solid var(--vp-c-divider);
}
.code-area,
.code-output {
  margin: 0;
  padding: 1rem;
  min-height: 240px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.8125rem;
  line-height: 1.55;
  background: #080b10;
  color: var(--vp-c-text-1);
  border: none;
  resize: vertical;
  overflow: auto;
}
.code-output {
  color: #22d3ee;
}
.code-area:focus {
  outline: none;
}
</style>
