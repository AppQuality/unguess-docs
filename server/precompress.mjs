// Writes .br and .gz siblings for text assets in a directory (default: ./build),
// so the server can serve them without compressing on every request.
import {readdir, readFile, stat, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {brotliCompressSync, constants, gzipSync} from 'node:zlib';

const dir = process.argv[2] ?? 'build';
const EXT = /\.(html|js|mjs|css|json|svg|xml|txt|md|yml|yaml|map|ico|wasm)$/i;
const MIN_SIZE = 1024;

let count = 0;
async function walk(d) {
  for (const entry of await readdir(d, {withFileTypes: true})) {
    const p = join(d, entry.name);
    if (entry.isDirectory()) await walk(p);
    else if (EXT.test(entry.name) && (await stat(p)).size >= MIN_SIZE) {
      const buf = await readFile(p);
      await writeFile(`${p}.br`, brotliCompressSync(buf, {params: {[constants.BROTLI_PARAM_QUALITY]: 11}}));
      await writeFile(`${p}.gz`, gzipSync(buf, {level: 9}));
      count++;
    }
  }
}

await walk(dir);
console.log(`[precompress] ${count} files compressed in ${dir}`);
