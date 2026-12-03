import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// Runs in Node.js at build time.
// SITE_URL / GITHUB_REPO / GITHUB_BRANCH can be overridden at build time (Docker build args).
const siteUrl = process.env.SITE_URL ?? 'https://docs.unguess.io';
const githubRepo = process.env.GITHUB_REPO ?? 'AppQuality/unguess-docs';
const githubBranch = process.env.GITHUB_BRANCH ?? 'master';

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
          editUrl: ({locale, docPath}) =>
            locale === 'en'
              ? `https://github.com/${githubRepo}/edit/${githubBranch}/docs/${docPath}`
              : `https://github.com/${githubRepo}/edit/${githubBranch}/i18n/${locale}/docusaurus-plugin-content-docs/current/${docPath}`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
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
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      copyright: `© ${new Date().getFullYear()} UNGUESS`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
