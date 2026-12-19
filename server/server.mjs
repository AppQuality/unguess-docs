// Production server for the UNGUESS docs container. Zero dependencies (Node >= 22).
//
//   GET /healthz          -> 200 "ok" (ALB health check)
//   GET /oauth/auth       -> starts the GitHub OAuth flow for the CMS (/admin)
//   GET /oauth/callback   -> exchanges the code and hands the token to the CMS window
//   everything else       -> static files from ./build (Docusaurus output)
//
// Env:
//   PORT                   default 8080
//   STATIC_DIR             default ../build relative to this file
//   PUBLIC_URL             e.g. https://docs.unguess.io (used for the OAuth redirect_uri)
//   GITHUB_CLIENT_ID       GitHub OAuth App client id
//   GITHUB_CLIENT_SECRET   GitHub OAuth App client secret
//   OAUTH_ALLOWED_USERS    optional comma separated GitHub logins allowed to sign in
import {createHash, createHmac, randomBytes, timingSafeEqual} from 'node:crypto';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {createServer} from 'node:http';
import {dirname, extname, join, normalize, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const PORT = Number(process.env.PORT ?? 8080);
const STATIC_DIR = resolve(
  process.env.STATIC_DIR ?? join(dirname(fileURLToPath(import.meta.url)), '..', 'build'),
);
const PUBLIC_URL = (process.env.PUBLIC_URL ?? `http://localhost:${PORT}`).replace(/\/+$/, '');
const CLIENT_ID = process.env.GITHUB_CLIENT_ID ?? '';
const CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET ?? '';
const ALLOWED_USERS = (process.env.OAUTH_ALLOWED_USERS ?? '')
  .split(',')
  .map((u) => u.trim().toLowerCase())
  .filter(Boolean);
// Key for signing the short-lived OAuth state cookie. Derived from the client secret so
// that every task of the service agrees on it without extra configuration.
const STATE_KEY = createHash('sha256').update(`state:${CLIENT_SECRET}`).digest();
const ALLOWED_SCOPES = new Set(['repo', 'public_repo', 'user', 'read:user', 'user:email']);
const LOCALES = ['it']; // non-default locales, for localized 404 pages

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.yml': 'text/yaml; charset=utf-8',
  '.yaml': 'text/yaml; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.wasm': 'application/wasm',
};

const BASE_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  ...(PUBLIC_URL.startsWith('https://')
    ? {'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'}
    : {}),
};

// ---------------------------------------------------------------------------
// Static files
// ---------------------------------------------------------------------------

async function fileIfExists(path) {
  try {
    const s = await stat(path);
    return s.isFile() ? {path, size: s.size, mtime: s.mtime} : null;
  } catch {
    return null;
  }
}

/** Map a URL pathname to a file in STATIC_DIR, following Docusaurus' output layout. */
async function resolveStatic(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (decoded.includes('\0')) return null;
  const rel = normalize(decoded).replace(/^([/\\])+/, '');
  const base = join(STATIC_DIR, rel);
  // Path traversal guard.
  if (base !== STATIC_DIR && !base.startsWith(STATIC_DIR + sep)) return null;

  const candidates = decoded.endsWith('/')
    ? [join(base, 'index.html'), base.replace(/[/\\]$/, '') + '.html']
    : [base, `${base}.html`, join(base, 'index.html')];
  for (const c of candidates) {
    const f = await fileIfExists(c);
    if (f) return f;
  }
  return null;
}

function cacheControl(pathname, filePath) {
  if (pathname.startsWith('/assets/')) return 'public, max-age=31536000, immutable';
  if (filePath.endsWith('.html') || pathname.startsWith('/admin/')) return 'no-cache';
  return 'public, max-age=3600';
}

async function sendFile(req, res, file, {status = 200, pathname = '/'} = {}) {
  const type = MIME[extname(file.path).toLowerCase()] ?? 'application/octet-stream';
  const headers = {
    ...BASE_HEADERS,
    'Content-Type': type,
    'Cache-Control': cacheControl(pathname, file.path),
    'Last-Modified': file.mtime.toUTCString(),
    Vary: 'Accept-Encoding',
  };

  // Serve the precompressed variant (see server/precompress.mjs) when available.
  let target = file;
  const accept = String(req.headers['accept-encoding'] ?? '');
  for (const [enc, ext] of [
    ['br', '.br'],
    ['gzip', '.gz'],
  ]) {
    if (!new RegExp(`\\b${enc}\\b`).test(accept)) continue;
    const compressed = await fileIfExists(file.path + ext);
    if (compressed) {
      target = compressed;
      headers['Content-Encoding'] = enc;
      break;
    }
  }
  headers['Content-Length'] = target.size;

  if (status === 200) {
    const ims = req.headers['if-modified-since'];
    if (ims && Math.floor(file.mtime.getTime() / 1000) <= Math.floor(Date.parse(ims) / 1000)) {
      res.writeHead(304, headers);
      return res.end();
    }
  }

  res.writeHead(status, headers);
  if (req.method === 'HEAD') return res.end();
  createReadStream(target.path)
    .on('error', () => res.destroy())
    .pipe(res);
}

async function notFound(req, res, pathname) {
  const locale = LOCALES.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  const page = await fileIfExists(join(STATIC_DIR, locale ?? '', '404.html'));
  if (page) return sendFile(req, res, page, {status: 404, pathname});
  res.writeHead(404, {...BASE_HEADERS, 'Content-Type': 'text/plain; charset=utf-8'});
  res.end('Not found');
}

// ---------------------------------------------------------------------------
// GitHub OAuth for the CMS (Decap/Sveltia "external OAuth client" protocol)
// ---------------------------------------------------------------------------

const b64url = (buf) => Buffer.from(buf).toString('base64url');
const sign = (value) => b64url(createHmac('sha256', STATE_KEY).update(value).digest());

function parseCookies(header = '') {
  return Object.fromEntries(
    header
      .split(';')
      .map((c) => c.trim().split('='))
      .filter(([k, v]) => k && v !== undefined)
      .map(([k, ...v]) => [k, decodeURIComponent(v.join('='))]),
  );
}

function safeEqual(a, b) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

const STATE_COOKIE = 'cms_oauth_state';
const cookieAttrs = `Path=/oauth; HttpOnly; SameSite=Lax; Max-Age=600${
  PUBLIC_URL.startsWith('https://') ? '; Secure' : ''
}`;

function oauthStart(req, res, url) {
  if (!CLIENT_ID || !CLIENT_SECRET) {
    return oauthResult(res, 'error', {error: 'OAuth is not configured on the server.'});
  }
  if ((url.searchParams.get('provider') ?? 'github') !== 'github') {
    return oauthResult(res, 'error', {error: 'Only the GitHub provider is supported.'});
  }
  const scope =
    (url.searchParams.get('scope') ?? 'repo,user')
      .split(/[ ,]+/)
      .filter((s) => ALLOWED_SCOPES.has(s))
      .join(',') || 'repo,user';

  const nonce = b64url(randomBytes(24));
  const state = `${nonce}.${sign(nonce)}`;
  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.search = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: `${PUBLIC_URL}/oauth/callback`,
    scope,
    state,
  }).toString();

  res.writeHead(302, {
    ...BASE_HEADERS,
    Location: authorize.toString(),
    'Set-Cookie': `${STATE_COOKIE}=${encodeURIComponent(state)}; ${cookieAttrs}`,
    'Cache-Control': 'no-store',
  });
  res.end();
}

async function oauthCallback(req, res, url) {
  const clear = `${STATE_COOKIE}=; Path=/oauth; Max-Age=0`;
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state') ?? '';
  const cookie = parseCookies(req.headers.cookie)[STATE_COOKIE] ?? '';
  const [nonce, sig] = state.split('.');

  if (url.searchParams.get('error')) {
    return oauthResult(res, 'error', {error: url.searchParams.get('error_description') ?? 'denied'}, clear);
  }
  if (!code || !nonce || !sig || !safeEqual(sig, sign(nonce)) || !safeEqual(cookie, state)) {
    return oauthResult(res, 'error', {error: 'Invalid OAuth state, please retry.'}, clear);
  }

  try {
    const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {Accept: 'application/json', 'Content-Type': 'application/json'},
      body: JSON.stringify({
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        code,
        redirect_uri: `${PUBLIC_URL}/oauth/callback`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    const data = await tokenRes.json();
    if (!data.access_token) {
      return oauthResult(res, 'error', {error: data.error_description ?? 'No token received.'}, clear);
    }

    if (ALLOWED_USERS.length) {
      const userRes = await fetch('https://api.github.com/user', {
        headers: {Authorization: `Bearer ${data.access_token}`, 'User-Agent': 'unguess-docs'},
        signal: AbortSignal.timeout(10_000),
      });
      const user = await userRes.json();
      if (!ALLOWED_USERS.includes(String(user.login ?? '').toLowerCase())) {
        return oauthResult(res, 'error', {error: `User ${user.login} is not allowed.`}, clear);
      }
    }

    return oauthResult(res, 'success', {token: data.access_token}, clear);
  } catch (err) {
    console.error('[oauth] token exchange failed', err);
    return oauthResult(res, 'error', {error: 'Token exchange failed.'}, clear);
  }
}

/**
 * Popup page: handshake with the CMS window (opener), then post the result.
 * Messages are only exchanged with our own origin.
 */
function oauthResult(res, status, content, setCookie) {
  const nonce = b64url(randomBytes(16));
  const message = `authorization:github:${status}:${JSON.stringify({provider: 'github', ...content})}`;
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Signing in…</title></head>
<body><p>${status === 'success' ? 'Signed in, you can close this window.' : 'Sign-in failed, you can close this window.'}</p>
<script nonce="${nonce}">
(() => {
  const origin = window.location.origin;
  const message = ${JSON.stringify(message)};
  if (!window.opener) return;
  window.addEventListener('message', (e) => {
    if (e.origin !== origin || e.source !== window.opener || e.data !== 'authorizing:github') return;
    window.opener.postMessage(message, origin);
    setTimeout(() => window.close(), 200);
  });
  window.opener.postMessage('authorizing:github', origin);
})();
</script></body></html>`;
  res.writeHead(200, {
    ...BASE_HEADERS,
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'`,
    ...(setCookie ? {'Set-Cookie': setCookie} : {}),
  });
  res.end(html);
}

// ---------------------------------------------------------------------------
// Router
// ---------------------------------------------------------------------------

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', 'http://localhost');
    const {pathname} = url;

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, {...BASE_HEADERS, Allow: 'GET, HEAD'});
      return res.end();
    }
    if (pathname === '/healthz') {
      res.writeHead(200, {'Content-Type': 'text/plain', 'Cache-Control': 'no-store'});
      return res.end('ok');
    }
    if (pathname === '/oauth/auth' || pathname === '/oauth/authorize') return oauthStart(req, res, url);
    if (pathname === '/oauth/callback') return await oauthCallback(req, res, url);

    // The CMS loads ./config.yml relative to the page: /admin must end with a slash.
    if (pathname === '/admin') {
      res.writeHead(301, {...BASE_HEADERS, Location: `/admin/${url.search}`});
      return res.end();
    }

    // Old slug with a typo, already shared in links: keep it working.
    const typo = pathname.match(/^(\/it)?\/connnect-your-ai-assistant(\.md)?$/);
    if (typo) {
      res.writeHead(301, {...BASE_HEADERS, Location: `${typo[1] ?? ''}/connect-your-ai-assistant${typo[2] ?? ''}${url.search}`});
      return res.end();
    }

    const file = await resolveStatic(pathname);
    if (file) return await sendFile(req, res, file, {pathname});
    return await notFound(req, res, pathname);
  } catch (err) {
    console.error('[server] error', err);
    if (!res.headersSent) res.writeHead(500, {'Content-Type': 'text/plain'});
    res.end('Internal error');
  }
});

server.keepAliveTimeout = 65_000; // > ALB idle timeout (60s)
server.headersTimeout = 66_000;
server.listen(PORT, () => {
  console.log(`[server] listening on :${PORT}, serving ${STATIC_DIR}`);
  if (!CLIENT_ID || !CLIENT_SECRET) console.warn('[server] GITHUB_CLIENT_ID/SECRET missing: /admin login disabled');
});

for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => {
    console.log(`[server] ${sig}, shutting down`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 10_000).unref();
  });
}
