// Minimal static server for dist/ used by the browser tests (no dependency).
// Mirrors Cloudflare Pages: /path/ serves /path/index.html, unknown paths serve /404.html with status 404.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const root = new URL('../../dist/', import.meta.url).pathname;
const port = Number(process.env.PORT ?? 4321);
// Applies the `/*` block of dist/_headers, as Cloudflare Pages does, so browser tests run under the real CSP.
const headersFile = join(root, '_headers');
const globalHeaders = existsSync(headersFile)
  ? Object.fromEntries(
      (readFileSync(headersFile, 'utf8').split(/\n(?=\S)/).find((b) => b.startsWith('/*\n')) ?? '')
        .split('\n')
        .slice(1)
        .filter((l) => l.includes(':'))
        .map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]),
    )
  : {};
// Local http server: HSTS and upgrade-insecure-requests would break plain-http tests.
delete globalHeaders['Strict-Transport-Security'];
if (globalHeaders['Content-Security-Policy']) {
  globalHeaders['Content-Security-Policy'] = globalHeaders['Content-Security-Policy'].replace(/;\s*upgrade-insecure-requests/, '');
}

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.avif': 'image/avif', '.webp': 'image/webp', '.woff2': 'font/woff2',
  '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.pdf': 'application/pdf', '.md': 'text/markdown',
};

createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  let file = join(root, path);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  let status = 200;
  if (!existsSync(file)) {
    status = 404;
    file = join(root, path.startsWith('/en/') ? 'en/404.html' : '404.html');
  }
  if (!existsSync(file)) {
    res.writeHead(404, { 'content-type': 'text/plain' }).end('Not found');
    return;
  }
  res.writeHead(status, { ...globalHeaders, 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
}).listen(port, () => console.log(`dist/ served on http://localhost:${port}`));
