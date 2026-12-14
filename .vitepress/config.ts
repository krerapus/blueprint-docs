import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

const guide = [
  { text: 'Getting started', link: '/getting-started/' },
  { text: 'Concepts', link: '/concepts/' },
  { text: 'Architecture', link: '/architecture/' },
  { text: 'Guides', link: '/guides/' },
]

const reference = [
  { text: 'CLI', link: '/reference/cli' },
  { text: 'Configuration', link: '/reference/configuration' },
  { text: 'Directory layout', link: '/reference/layout' },
  { text: 'Skills and commands', link: '/reference/skills' },
  { text: 'Environment', link: '/reference/environment' },
  { text: 'Releases', link: '/releases/' },
]

const site = withMermaid(
  defineConfig({
    title: 'Blueprint',
    description:
      'Shared harness for AI coding agents. One contract, projected into Cursor, Claude Code, and Codex.',
    lang: 'en-US',
    base: '/blueprint-docs/',
    srcDir: 'docs',
    vite: {
      publicDir: fileURLToPath(new URL('./public', import.meta.url)),
    },
    cleanUrls: true,
    lastUpdated: true,
    themeConfig: {
      logo: '/logo.svg',
      siteTitle: 'Blueprint',
      nav: [
        { text: 'Docs', link: '/getting-started/' },
        { text: 'Architecture', link: '/architecture/' },
        { text: 'Reference', link: '/reference/cli' },
        {
          text: 'Repos',
          items: [
            { text: 'CLI', link: 'https://github.com/krerapus/agent-harness-blueprint' },
            { text: 'Assets', link: 'https://github.com/krerapus/assets-blueprint' },
            { text: 'Homebrew', link: 'https://github.com/krerapus/homebrew-blueprint' },
          ],
        },
      ],
      sidebar: {
        '/getting-started/': guide,
        '/concepts/': guide,
        '/architecture/': guide,
        '/guides/': guide,
        '/reference/': reference,
        '/releases/': reference,
      },
      search: { provider: 'local' },
      outline: { level: [2, 3] },
      socialLinks: [
        { icon: 'github', link: 'https://github.com/krerapus/blueprint-docs' },
      ],
      footer: {
        message: 'Concepts live here. Commands, packs, and the Formula stay in their own repos.',
        copyright: 'MIT',
      },
    },
  }),
)

site.vite ??= {}
site.vite.optimizeDeps ??= {}
const include = new Set(site.vite.optimizeDeps.include ?? [])
include.add('mermaid')
include.add('elkjs/lib/elk.bundled.js')
site.vite.optimizeDeps.include = [...include]
site.vite.plugins ??= []
site.vite.plugins.push({
  name: 'lazy-mermaid',
  enforce: 'post',
  transform(code: string, id: string) {
    if (!id.includes('vitepress/dist/client/app/index.js')) return
    if (!code.includes('vitepress-plugin-mermaid/Mermaid.vue')) return
    if (code.includes('defineAsyncComponent')) return
    const next = code.replace(
      /import\s+Mermaid\s+from\s+['"]vitepress-plugin-mermaid\/Mermaid\.vue['"];?/,
      "import { defineAsyncComponent } from 'vue'\nconst Mermaid = defineAsyncComponent(() => import('vitepress-plugin-mermaid/Mermaid.vue'))",
    )
    return next === code ? undefined : next
  },
})

// VitePress preloads every dynamic import of the app entry on every page.
// Drop that one link so Mermaid is fetched only when a page renders a diagram.
site.transformHtml = (code: string) =>
  code.replace(/\n\s*<link rel="modulepreload" href="[^"]*Mermaid[^"]*">/g, '')

export default site
