import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// Runs in Node.js at build time.
// SITE_URL / GITHUB_REPO can be overridden at build time (Docker build args).
const siteUrl = process.env.SITE_URL ?? 'https://docs.unguess.io';
const githubRepo = process.env.GITHUB_REPO ?? 'AppQuality/unguess-docs';

const config: Config = {
  title: 'UNGUESS Support',
  tagline: 'Be smart from the start',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: siteUrl,
  baseUrl: '/',
  // Pages are emitted as <route>.html (server/server.mjs resolves them).
  trailingSlash: false,

  organizationName: githubRepo.split('/')[0],
  projectName: githubRepo.split('/')[1],

  onBrokenLinks: 'throw',

  markdown: {
    // .md files are parsed as CommonMark, .mdx as MDX: content written in the
    // CMS editor won't break the build because of a stray `{` or `<`.
    format: 'detect',
    // Keep the `:::tip Title` admonition syntax (written by the CMS component in
    // static/admin/index.html): `future.v4` turns this compat off by default.
    // shortcut: compat goes away in Docusaurus v4, then switch content + CMS to `:::tip[Title]`.
    mdx1Compat: {admonitions: true},
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'it'],
    localeConfigs: {
      en: {label: 'English'},
      it: {label: 'Italiano'},
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // A folder whose _category_.json has "customProps": {"hidden": true} is left out of
          // the sidebar; its articles stay reachable by URL and links.
          sidebarItemsGenerator: ({defaultSidebarItemsGenerator, ...args}) => {
            const hiddenDirs = Object.entries(args.categoriesMetadata)
              .filter(([, meta]) => meta.customProps?.hidden === true)
              .map(([dir]) => dir);
            return defaultSidebarItemsGenerator({
              ...args,
              docs: args.docs.filter(
                (doc) =>
                  !hiddenDirs.some(
                    (dir) => doc.sourceDirName === dir || doc.sourceDirName.startsWith(`${dir}/`),
                  ),
              ),
            });
          },
          routeBasePath: '/',
        },
        blog: false,
        // GA4 (G-7E3BSFVW2P) is configured inside this GTM container.
        googleTagManager: {
          containerId: 'GTM-5LN74QTN',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        // The search page has no content worth indexing.
        sitemap: {ignorePatterns: ['/search', '/it/search']},
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      // llms.txt / llms-full.txt and a .md copy of every page, for AI agents (llmstxt.org).
      'docusaurus-plugin-llms',
      {
        title: 'UNGUESS Support Center',
        description:
          'How to use UNGUESS, the platform to test digital products with real people: tests, bugs, videos, insights, account and help.',
        generateMarkdownFiles: true,
        excludeImports: true,
        removeDuplicateHeadings: true,
        // Tester-only pages, hidden from the sidebar and search too.
        ignoreFiles: ['getting-started/**'],
        // Same order as the sidebar (default is alphabetical by folder).
        includeOrder: [
          'start/what-is-unguess.md',
          'start/key-concepts.md',
          'start/create-your-account.md',
          'start/your-first-activity.md',
          'start/**',
          'test-types/overview.md',
          'test-types/**',
          'features/**',
          'integrations/**',
          'account/**',
          'help/**',
        ],
      },
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        // Index built at build time, searched in the browser: no external service.
        hashed: true,
        language: ['en', 'it'],
        docsRouteBasePath: '/',
        indexBlog: false,
        // Typo tolerance: terms longer than 1 char also match with 1 edit (e.g. "screnshot").
        fuzzyMatchingDistance: 1,
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 8,
        // Hidden folders (customProps.hidden) stay out of search too.
        ignoreFiles: [/^getting-started(\/|$)/],
      },
    ],
  ],

  themeConfig: {
    image: 'img/unguess-social-card.png',
    colorMode: {
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: '',
      logo: {
        alt: 'UNGUESS Logo',
        src: 'img/unguess.svg',
        srcDark: 'img/unguess-dark.svg',
      },
      items: [
        {
          href: 'https://app.unguess.io',
          label: 'Open UNGUESS',
          position: 'right',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        // Not in the navbar: the search plugin would index the article under a "Contact support" section.
        {label: 'Contact support', to: '/help/contact-support'},
        {label: 'unguess.io', href: 'https://unguess.io'},
        {label: 'Privacy Policy', href: 'https://unguess.io/privacy-policy/'},
        {label: 'Terms and Conditions', href: 'https://unguess.io/terms-and-conditions/'},
      ],
      copyright: `© ${new Date().getFullYear()} UNGUESS`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.nightOwl,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
