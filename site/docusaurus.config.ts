import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { dirname } from 'node:path'
import type { Options as DocsOptions } from '@docusaurus/plugin-content-docs'
import type { Options as ThemeOptions } from '@docusaurus/theme-classic'
import type { UserThemeConfig } from '@docusaurus/theme-common'
import type { Config } from '@docusaurus/types'
import { repoFacts } from './scripts/repo-facts.mts'
import site from './site.json'

// GitHub Pages: pages.yml builds the newest release at the root and main under /autolever/next/ with SITE_NEXT=true
const baseUrl = process.env.SITE_NEXT === 'true' ? `${site.baseUrl}next/` : site.baseUrl
const repo = `https://github.com/${site.repo}`
// the config loader (jiti) has import.meta.url, not import.meta.resolve
const require = createRequire(import.meta.url)
// the logos, icon and social image of @rangefoundry/brand, served from the site root
const brand = dirname(require.resolve('@rangefoundry/brand/autolever/autolever-icon.svg'))

const config = async (): Promise<Config> => ({
  title: site.title,
  tagline: site.description,
  url: site.url,
  baseUrl,
  trailingSlash: true,
  titleDelimiter: '-',
  favicon: 'autolever-icon.svg',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
  staticDirectories: ['static', brand],
  // the search box of src/theme/SearchBar.tsx: it reads the index next to this script
  stylesheets: [`${baseUrl}pagefind/pagefind-component-ui.css`],
  scripts: [{ src: `${baseUrl}pagefind/pagefind-component-ui.js`, defer: true }],
  // the pieces of the classic preset the site uses, without its blog, pages, SVG-as-component and search plugins
  themes: [
    [
      '@docusaurus/theme-classic',
      {
        customCss: [require.resolve('@rangefoundry/brand/autolever/autolever-theme.css'), './src/css/site.css'],
      } satisfies ThemeOptions,
    ],
  ],
  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      // the pages are docs/ of the repository; docs/agents/ is for agents and docs/_snippets/ holds the texts pages
      // import, neither is a page
      { path: '../docs', routeBasePath: '/', sidebarPath: './sidebars.ts', exclude: ['agents/**', '_snippets/**'] } satisfies DocsOptions,
    ],
    '@docusaurus/plugin-sitemap',
    // data/buildguide.json comes from main.py; the build validates and checks it
    ['@landinhaus/docusaurus-plugin-buildguide', { data: '../data/buildguide.json' }],
    // the search index of the built site (scripts/search.mts), in its own process: the config loader cannot
    // require the ESM-only pagefind package
    ({ siteDir }) => ({
      name: 'search-index',
      postBuild: ({ outDir }) => {
        execFileSync(process.execPath, ['scripts/search.mts', outDir], { cwd: siteDir, stdio: 'inherit' })
      },
    }),
  ],
  themeConfig: {
    // the link preview of every page
    image: 'autolever-light-1280x640.png',
    metadata: [
      { name: 'twitter:card', content: 'summary_large_image' },
      { property: 'og:image:width', content: '1280' },
      { property: 'og:image:height', content: '640' },
    ],
    navbar: {
      // the wordmark names the site: dark ink on the light navbar, light on the dark one
      logo: { alt: site.title, src: 'autolever-light.svg', srcDark: 'autolever-dark.svg' },
      items: [
        // read once per build, the browser makes no request to GitHub
        { type: 'custom-repo', repo: site.repo, facts: await repoFacts(site.repo), position: 'right' },
        { type: 'search', position: 'right' },
      ],
    },
    footer: {
      links: [
        { label: 'Repository', href: repo },
        { label: 'Discord', href: site.discord },
        { label: 'Licenses', href: `${repo}#community-and-license` },
      ],
    },
    colorMode: { respectPrefersColorScheme: true },
    // code in the token colors: one color for every token keeps 4.5:1 in both schemes
    prism: { theme: { plain: { color: 'var(--ink)', backgroundColor: 'var(--surface-alt)' }, styles: [] } },
  } satisfies UserThemeConfig,
})

export default config
