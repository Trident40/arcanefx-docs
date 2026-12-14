#!/usr/bin/env node
/**
 * Automated TypeScript (.d.ts) to ArcaneFX (arcanefx) Markdown API Reference Generator
 * Uses built-in Node.js 22 modules only (no external dependencies).
 *
 * Usage: node scripts/generate-lua-docs.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const CONTRACTS = [
  {
    scope: 'server',
    inputPath: path.join(ROOT_DIR, 'contracts', 'server.d.ts'),
  },
  {
    scope: 'client',
    inputPath: path.join(ROOT_DIR, 'contracts', 'client.d.ts'),
  },
];

const API_OUTPUT_DIR = path.join(ROOT_DIR, 'docs', 'api');
const SIDEBAR_PATH = path.join(ROOT_DIR, 'docs', '.vitepress', 'generated-sidebar.json');

const INSTANCE_RECEIVERS = {
  BasePlayer: 'player',
  StateBag: 'stateBag',
  Color: 'color',
  Quaternion: 'quat',
  Vector3: 'vec',
  Character: 'character',
  BeastEntity: 'beast',
  NpcCharacter: 'npc',
  ZoneHandle: 'zone',
  WebViewInstance: 'view',
};

/**
 * Converts a TypeScript type annotation into a readable arcanefx Lua type.
 * @param {string} rawType
 * @returns {{ luaType: string, isAsync: boolean }}
 */
export function tsTypeToLua(rawType) {
  const cleaned = rawType.trim().replace(/\s+/g, ' ');

  const promiseMatch = cleaned.match(/^Promise<(.+)>$/);
  if (promiseMatch) {
    const inner = tsTypeToLua(promiseMatch[1]);
    return { luaType: inner.luaType, isAsync: true };
  }

  if (cleaned.includes('|')) {
    const parts = cleaned
      .split('|')
      .map((p) => p.trim())
      .filter((p) => p !== 'undefined' && p !== 'null');
    if (parts.length === 0) return { luaType: 'nil', isAsync: false };
    if (parts.length === 1) {
      const inner = tsTypeToLua(parts[0]);
      return { luaType: `${inner.luaType} | nil`, isAsync: inner.isAsync };
    }
    const mapped = parts.map((p) => tsTypeToLua(p).luaType);
    return { luaType: Array.from(new Set(mapped)).join(' | '), isAsync: false };
  }

  if (cleaned === 'string' || /^['"].*['"]$/.test(cleaned)) {
    return { luaType: 'string', isAsync: false };
  }
  if (cleaned === 'number' || cleaned === 'bigint') {
    return { luaType: 'number', isAsync: false };
  }
  if (cleaned === 'boolean' || cleaned === 'true' || cleaned === 'false') {
    return { luaType: 'boolean', isAsync: false };
  }
  if (cleaned === 'void' || cleaned === 'undefined' || cleaned === 'null') {
    return { luaType: 'nil', isAsync: false };
  }
  if (cleaned === 'any' || cleaned === 'unknown') {
    return { luaType: 'any', isAsync: false };
  }
  if (cleaned === 'Vector3') {
    return { luaType: '{ x = number, y = number, z = number }', isAsync: false };
  }
  if (cleaned === 'Vector2') {
    return { luaType: '{ x = number, y = number }', isAsync: false };
  }
  if (cleaned === 'Vector4') {
    return { luaType: '{ x = number, y = number, z = number, w = number }', isAsync: false };
  }
  if (cleaned === 'Color') {
    return { luaType: '{ r = number, g = number, b = number, a = number }', isAsync: false };
  }
  if (cleaned === 'Quaternion') {
    return { luaType: '{ x = number, y = number, z = number, w = number }', isAsync: false };
  }
  if (/^Record<.+>$/.test(cleaned) || cleaned === 'object' || cleaned.startsWith('{')) {
    return { luaType: 'table', isAsync: false };
  }
  if (cleaned.endsWith('[]') || /^Array<.+>$/.test(cleaned)) {
    return { luaType: 'table', isAsync: false };
  }
  if (/^\(.*\)\s*=>/.test(cleaned) || cleaned === 'Function') {
    return { luaType: 'function(...)', isAsync: false };
  }

  return { luaType: cleaned, isAsync: false };
}

function parseJsDoc(rawComment) {
  const lines = rawComment
    .replace(/^\/\*\*/, '')
    .replace(/\*\/$/, '')
    .split('\n')
    .map((line) => line.replace(/^\s*\*\s?/, ''));

  const descLines = [];
  const params = {};
  let returns = '';
  let luaReceiver;
  let luaSeparator;
  const exampleLines = [];
  let inExample = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('@param ')) {
      inExample = false;
      const m = trimmed.match(/^@param\s+(?:\{[^}]+\}\s+)?([A-Za-z0-9_]+)\s*-?\s*(.*)$/);
      if (m) params[m[1]] = m[2].trim();
    } else if (trimmed.startsWith('@returns ') || trimmed.startsWith('@return ')) {
      inExample = false;
      returns = trimmed.replace(/^@returns?\s+(?:\{[^}]+\}\s+)?/, '').trim();
    } else if (trimmed.startsWith('@luaReceiver ')) {
      inExample = false;
      luaReceiver = trimmed.replace(/^@luaReceiver\s+/, '').trim();
    } else if (trimmed.startsWith('@luaSeparator ')) {
      inExample = false;
      const sep = trimmed.replace(/^@luaSeparator\s+/, '').trim();
      if (sep === '.' || sep === ':') luaSeparator = sep;
    } else if (trimmed.startsWith('@example')) {
      inExample = true;
      const rest = trimmed.replace(/^@example\s*/, '');
      if (rest) exampleLines.push(rest);
    } else if (trimmed.startsWith('@')) {
      inExample = false;
    } else if (inExample) {
      exampleLines.push(line);
    } else {
      descLines.push(line.trim());
    }
  }

  return {
    description: descLines.join(' ').replace(/\s+/g, ' ').trim(),
    params,
    returns,
    luaReceiver,
    luaSeparator,
    example: exampleLines.length > 0 ? exampleLines.join('\n').trim() : undefined,
  };
}

function splitTopLevelParams(paramStr) {
  const result = [];
  let current = '';
  let angle = 0;
  let paren = 0;
  let brace = 0;
  let bracket = 0;

  for (let i = 0; i < paramStr.length; i++) {
    const ch = paramStr[i];
    if (ch === '<') angle++;
    else if (ch === '>') angle = Math.max(0, angle - 1);
    else if (ch === '(') paren++;
    else if (ch === ')') paren = Math.max(0, paren - 1);
    else if (ch === '{') brace++;
    else if (ch === '}') brace = Math.max(0, brace - 1);
    else if (ch === '[') bracket++;
    else if (ch === ']') bracket = Math.max(0, bracket - 1);

    if (ch === ',' && angle === 0 && paren === 0 && brace === 0 && bracket === 0) {
      if (current.trim()) result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) result.push(current.trim());
  return result;
}

function findMatchingBrace(source, openIndex) {
  let depth = 0;
  let inSingle = false;
  let inDouble = false;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = openIndex; i < source.length; i++) {
    const ch = source[i];
    const next = source[i + 1];

    if (inLineComment) {
      if (ch === '\n') inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (inSingle) {
      if (ch === '\\') { i++; continue; }
      if (ch === "'") inSingle = false;
      continue;
    }
    if (inDouble) {
      if (ch === '\\') { i++; continue; }
      if (ch === '"') inDouble = false;
      continue;
    }

    if (ch === '/' && next === '/') {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i++;
      continue;
    }
    if (ch === "'") { inSingle = true; continue; }
    if (ch === '"') { inDouble = true; continue; }

    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function splitMembers(body) {
  const members = [];
  let i = 0;

  while (i < body.length) {
    while (i < body.length && /\s/.test(body[i])) i++;
    if (i >= body.length) break;

    let chunk = '';
    while (i < body.length) {
      while (i < body.length && /\s/.test(body[i])) {
        chunk += body[i];
        i++;
      }
      if (body.slice(i, i + 2) === '/*') {
        const end = body.indexOf('*/', i + 2);
        if (end !== -1) {
          chunk += body.slice(i, end + 2);
          i = end + 2;
          continue;
        }
      }
      if (body.slice(i, i + 2) === '//') {
        const end = body.indexOf('\n', i + 2);
        if (end !== -1) {
          chunk += body.slice(i, end + 1);
          i = end + 1;
          continue;
        }
      }
      break;
    }

    let angle = 0;
    let paren = 0;
    let brace = 0;
    let bracket = 0;

    while (i < body.length) {
      const ch = body[i];
      if (ch === '<') angle++;
      else if (ch === '>') angle = Math.max(0, angle - 1);
      else if (ch === '(') paren++;
      else if (ch === ')') paren = Math.max(0, paren - 1);
      else if (ch === '{') brace++;
      else if (ch === '}') brace = Math.max(0, brace - 1);
      else if (ch === '[') bracket++;
      else if (ch === ']') bracket = Math.max(0, bracket - 1);

      chunk += ch;
      i++;

      if (ch === ';' && angle === 0 && paren === 0 && brace === 0 && bracket === 0) {
        break;
      }
    }

    if (chunk.trim()) members.push(chunk.trim());
  }

  return members;
}

export function parseDtsDeclarations(dtsSource) {
  const declarations = [];
  const declRegex = /(?:\/\*\*[\s\S]*?\*\/\s*)?(?:export\s+)?(?:declare\s+)?(interface|class|namespace)\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s+(?:extends|implements)\s+[A-Za-z0-9_<>,\s]+)?\s*\{/g;

  let match;
  while ((match = declRegex.exec(dtsSource)) !== null) {
    const fullPrefix = match[0];
    const kind = match[1];
    const name = match[2];
    const openBraceIdx = match.index + fullPrefix.length - 1;
    const closeBraceIdx = findMatchingBrace(dtsSource, openBraceIdx);

    if (closeBraceIdx === -1) continue;

    const jsDocMatch = fullPrefix.match(/\/\*\*([\s\S]*?)\*\//);
    const jsDoc = jsDocMatch
      ? parseJsDoc(`/**${jsDocMatch[1]}*/`)
      : { description: '', params: {}, returns: '', luaReceiver: undefined, luaSeparator: undefined, example: undefined };

    const body = dtsSource.slice(openBraceIdx + 1, closeBraceIdx);
    const memberChunks = splitMembers(body);
    const properties = [];
    const methods = [];

    for (const rawChunk of memberChunks) {
      let memberJsDoc = { description: '', params: {}, returns: '' };
      let declLine = rawChunk;
      const docMatch = rawChunk.match(/^(\/\*\*[\s\S]*?\*\/)\s*([\s\S]*)$/);
      if (docMatch) {
        memberJsDoc = parseJsDoc(docMatch[1]);
        declLine = docMatch[2].trim();
      } else {
        declLine = declLine.replace(/^\/\/.*\n/gm, '').trim();
      }

      if (!declLine || declLine.startsWith('[')) continue;

      const isStatic = /\bstatic\s+/.test(declLine);
      const isReadonly = /\breadonly\s+/.test(declLine);
      const normalized = declLine
        .replace(/^(?:public|private|protected|static|readonly|function|const|let)\s+/g, '')
        .replace(/;\s*$/, '')
        .trim();

      const methodMatch = normalized.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*(?:<[^>]+>)?\s*\(([\s\S]*)\)\s*:\s*([\s\S]+)$/);
      if (methodMatch) {
        const methodName = methodMatch[1];
        const rawParams = methodMatch[2].trim();
        const returnTsType = methodMatch[3].trim();
        const retConv = tsTypeToLua(returnTsType);

        const params = rawParams
          ? splitTopLevelParams(rawParams).map((p) => {
              const pMatch = p.match(/^(\.\.\.)?([A-Za-z_][A-Za-z0-9_]*)(\?)?\s*:\s*([\s\S]+)$/);
              if (!pMatch) {
                return { name: p, tsType: 'any', luaType: 'any', optional: false, description: '' };
              }
              const isRest = Boolean(pMatch[1]);
              const rawName = pMatch[2];
              const paramName = isRest ? '...' : rawName;
              const optional = Boolean(pMatch[3]);
              const tsType = pMatch[4].trim();
              return {
                name: paramName,
                tsType,
                luaType: tsTypeToLua(tsType).luaType,
                optional,
                description: memberJsDoc.params[rawName] || '',
              };
            })
          : [];

        methods.push({
          name: methodName,
          params,
          returnTsType,
          returnLuaType: retConv.luaType,
          isAsync: retConv.isAsync,
          isStatic,
          description: memberJsDoc.description || `${methodName} method.`,
          returnDescription: memberJsDoc.returns,
          example: memberJsDoc.example,
        });
        continue;
      }

      const propMatch = normalized.match(/^([A-Za-z_][A-Za-z0-9_]*)(\?)?\s*:\s*([\s\S]+)$/);
      if (propMatch) {
        const propName = propMatch[1];
        const optional = Boolean(propMatch[2]);
        const tsType = propMatch[3].trim();
        properties.push({
          name: propName,
          tsType,
          luaType: tsTypeToLua(tsType).luaType,
          readonly: isReadonly,
          optional,
          description: memberJsDoc.description || `${propName} property.`,
        });
      }
    }

    declarations.push({
      name,
      slug: name.toLowerCase(),
      kind,
      luaReceiver: jsDoc.luaReceiver || INSTANCE_RECEIVERS[name] || name,
      luaSeparator: jsDoc.luaSeparator || ':',
      description: jsDoc.description || `${name} API reference for ArcaneFX (arcanefx).`,
      properties,
      methods,
    });

    declRegex.lastIndex = closeBraceIdx + 1;
  }

  return declarations;
}

export function renderDeclarationMarkdown(decl, scope) {
  const scopeLabel = scope === 'server' ? 'Server' : 'Client';
  const lines = [];

  lines.push(`# ${decl.name}`);
  lines.push('');
  lines.push(`**Environment:** \`${scopeLabel}\` · **Lua Receiver:** \`${decl.luaReceiver}\``);
  lines.push('');
  lines.push(decl.description);
  lines.push('');

  if (decl.properties.length > 0) {
    lines.push('## Properties');
    lines.push('');
    lines.push('| Property | Lua Type | Access | Description |');
    lines.push('| --- | --- | --- | --- |');
    for (const prop of decl.properties) {
      const access = prop.readonly ? 'read-only' : 'read / write';
      const optSuffix = prop.optional ? ' _(optional)_' : '';
      lines.push(`| \`${decl.luaReceiver}.${prop.name}\` | \`${prop.luaType}\` | ${access} | ${prop.description}${optSuffix} |`);
    }
    lines.push('');
  }

  if (decl.methods.length > 0) {
    lines.push('## Methods');
    lines.push('');

    for (const method of decl.methods) {
      const argNames = method.params.map((p) => (p.optional ? `${p.name}?` : p.name)).join(', ');
      const callSignature = `${decl.luaReceiver}${decl.luaSeparator}${method.name}(${argNames})`;

      lines.push(`### \`${callSignature}\``);
      lines.push('');
      lines.push(method.description);
      lines.push('');

      if (method.isAsync) {
        lines.push('::: info Async Execution (`CreateThread`)');
        lines.push(
          `This method resolves asynchronously from an ArcaneMP \`Promise<${method.returnTsType.replace(/^Promise<(.+)>$/, '$1')}>\`. Wrap calls in \`CreateThread(function() ... end)\` so your resource loop stays non-blocking.`
        );
        lines.push(':::');
        lines.push('');
      }

      lines.push('```lua');
      const retPrefix = method.returnLuaType === 'nil' ? '' : 'local result = ';
      const exampleArgs = method.params.map((p) => p.name).join(', ');
      if (method.isAsync) {
        lines.push('CreateThread(function()');
        lines.push(`  ${retPrefix}${decl.luaReceiver}${decl.luaSeparator}${method.name}(${exampleArgs})`);
        lines.push('end)');
      } else {
        lines.push(`${retPrefix}${decl.luaReceiver}${decl.luaSeparator}${method.name}(${exampleArgs})`);
      }
      lines.push('```');
      lines.push('');

      if (method.params.length > 0) {
        lines.push('| Parameter | Lua Type | Required | Description |');
        lines.push('| --- | --- | --- | --- |');
        for (const param of method.params) {
          lines.push(`| \`${param.name}\` | \`${param.luaType}\` | ${param.optional ? 'Optional' : 'Required'} | ${param.description || '—'} |`);
        }
        lines.push('');
      }

      if (method.returnLuaType !== 'nil' || method.returnDescription) {
        lines.push(`**Returns:** \`${method.returnLuaType}\`${method.returnDescription ? ` — ${method.returnDescription}` : ''}`);
        lines.push('');
      }

      if (method.example) {
        lines.push('**Example:**');
        lines.push('');
        lines.push('```lua');
        lines.push(method.example);
        lines.push('```');
        lines.push('');
      }
    }
  }

  return lines.join('\n');
}

function run() {
  const sidebar = { server: [], client: [] };
  let totalFiles = 0;

  fs.mkdirSync(API_OUTPUT_DIR, { recursive: true });

  // Remove stale generated markdown files so deleted declarations do not linger
  for (const entry of fs.readdirSync(API_OUTPUT_DIR)) {
    if (entry.endsWith('.md')) {
      fs.unlinkSync(path.join(API_OUTPUT_DIR, entry));
    }
  }

  for (const contract of CONTRACTS) {
    if (!fs.existsSync(contract.inputPath)) {
      console.warn(`[generate-lua-docs] Skipping missing contract: ${contract.inputPath}`);
      continue;
    }

    const dtsSource = fs.readFileSync(contract.inputPath, 'utf8');
    const decls = parseDtsDeclarations(dtsSource);

    for (const decl of decls) {
      const mdPath = path.join(API_OUTPUT_DIR, `${contract.scope}-${decl.slug}.md`);
      const markdown = renderDeclarationMarkdown(decl, contract.scope);
      fs.writeFileSync(mdPath, markdown, 'utf8');

      sidebar[contract.scope].push({
        text: decl.name,
        link: `/api/${contract.scope}-${decl.slug}`,
      });
      totalFiles++;
    }
  }

  fs.mkdirSync(path.dirname(SIDEBAR_PATH), { recursive: true });
  fs.writeFileSync(SIDEBAR_PATH, JSON.stringify(sidebar, null, 2) + '\n', 'utf8');
  console.log(`[generate-lua-docs] Generated ${totalFiles} Markdown API pages in docs/api/ and updated generated-sidebar.json.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  run();
}
