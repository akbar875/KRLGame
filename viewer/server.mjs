import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const viewer = fileURLToPath(new URL('.', import.meta.url));
const roots = new Map([
  ['/assets/', resolve(viewer, '../runtime-assets/depok-bojonggede')],
  ['/three/', resolve(viewer, 'node_modules/three')],
  ['/', resolve(viewer, 'public')],
]);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.geojson': 'application/geo+json', '.glb': 'model/gltf-binary',
  '.wav': 'audio/wav', '.txt': 'text/plain; charset=utf-8', '.woff2': 'font/woff2', '.wasm': 'application/wasm',
};

const server = createServer(async (request, response) => {
  try {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const [prefix, root] = [...roots].find(([key]) => path.startsWith(key));
    const relative = path.slice(prefix.length) || 'index.html';
    const snapshot = path === '/osm-context.json';
    const file = snapshot ? resolve(viewer, '../source-art/depok-bojonggede/osm-overpass.json') : resolve(root, relative);
    const type = types[extname(file)];
    if ((!snapshot && !file.startsWith(root + sep)) || !type) throw new Error('File unavailable');
    const info = await stat(file);
    if (!info.isFile()) throw new Error('File unavailable');
    response.writeHead(200, {
      'Content-Type': type, 'Content-Length': info.size, 'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    if (request.method === 'HEAD') response.end();
    else createReadStream(file).pipe(response);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('File tidak tersedia.');
  }
});

const port = Number(process.env.KRL_VIEWER_PORT || 5173);
server.listen(port, '127.0.0.1', () => console.log(`Lintas KRL viewer · http://127.0.0.1:${server.address().port}/`));
