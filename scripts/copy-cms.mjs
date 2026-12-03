// Copies the Sveltia CMS bundle from node_modules into static/admin so the
// admin UI is self-hosted (no runtime CDN). Runs on `postinstall`.
// The version is pinned in package.json: bump it with `npm i -D @sveltia/cms@x.y.z`.
import {cpSync, existsSync, mkdirSync, rmSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'node_modules', '@sveltia', 'cms', 'dist');
const dest = join(root, 'static', 'admin');

if (!existsSync(src)) {
  console.warn('[copy-cms] @sveltia/cms not installed, skipping');
  process.exit(0);
}

mkdirSync(dest, {recursive: true});
rmSync(join(dest, 'chunks'), {recursive: true, force: true});
cpSync(join(src, 'sveltia-cms.js'), join(dest, 'sveltia-cms.js'));
cpSync(join(src, 'chunks'), join(dest, 'chunks'), {
  recursive: true,
  filter: (file) => !file.endsWith('.map'),
});
console.log('[copy-cms] Sveltia CMS copied to static/admin');
