import { defineConfig } from 'vitepress';
import generatedSidebar from './generated-sidebar.json' with { type: 'json' };

export default defineConfig({
  // GitHub Pages project subpath — change to '/<your-repo-name>/' (or '/' for a custom domain) if renamed
  base: '/arcanefx-docs/',
  title: 'ArcaneFX',
  description: 'ArcaneFX — Lua 5.4 Runtime for ArcaneMP by TRIDENT • Derivative Gaming.',
  appearance: 'force-dark',
  cleanUrls: true,
  ignoreDeadLinks: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/arcanefx-docs/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#22D3EE' }],
    ['meta', { property: 'og:title', content: 'ArcaneFX Documentation' }],
    ['meta', { property: 'og:description', content: 'ArcaneFX — Lua 5.4 Runtime for ArcaneMP.' }],
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'ArcaneFX',
    search: {
      provider: 'local',
    },

    nav: [
      { text: 'Guide', link: '/guide/installation' },
      { text: 'Core API', link: '/core/ui-webview' },
      { text: 'Cookbook', link: '/cookbook/examples' },
      { text: 'Server API', link: generatedSidebar.server[0]?.link ?? '/api/server-events' },
      { text: 'Client API', link: generatedSidebar.client[0]?.link ?? '/api/client-events' },
    ],

    sidebar: [
      {
        text: 'Getting Started',
        collapsed: false,
        items: [
          { text: 'Overview', link: '/' },
          { text: 'Installation & config.json', link: '/guide/installation' },
          { text: 'tridentfest.lua Specification', link: '/guide/tridentfest' },
          { text: '/afx Commands & Profiler', link: '/guide/commands-profiler' },
          { text: 'In-Game Error Overlay', link: '/guide/error-overlay' },
          { text: 'VS Code Autocomplete', link: '/guide/vscode-setup' },
          { text: 'JS-to-Lua Guide', link: '/guide/js-to-lua' },
        ],
      },
      {
        text: 'Core ArcaneFX API',
        collapsed: false,
        items: [
          { text: 'UI WebView Panels', link: '/core/ui-webview' },
          { text: 'Net Events & RPCs', link: '/core/networking-rpc' },
          { text: 'Foundations (hmp-*) Bridge', link: '/core/foundations' },
          { text: 'Storage / Http / CreateThread / exports', link: '/core/storage-http-threads' },
        ],
      },
      {
        text: 'Cookbook',
        collapsed: false,
        items: [
          { text: 'Full-Stack Lua Examples', link: '/cookbook/examples' },
        ],
      },
      {
        text: 'ArcaneMP Server Lua Reference',
        collapsed: true,
        items: generatedSidebar.server,
      },
      {
        text: 'ArcaneMP Client Lua Reference',
        collapsed: true,
        items: generatedSidebar.client,
      },
    ],

    footer: {
      message: 'Built for ArcaneMP Lua 5.4 developers',
      copyright: 'TRIDENT • Derivative Gaming',
    },
  },
});
