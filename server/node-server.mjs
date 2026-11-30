import http from 'node:http';
import { Readable } from 'node:stream';
import worker from '../dist/server/index.js';

const port = Number(process.env.PORT || 3000);
const MAX_BODY = 4_000_000;

const server = http.createServer(async (req, res) => {
  try {
    if (req.url === '/healthz' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'text/plain', 'Cache-Control': 'no-store' });
      res.end('ok');
      return;
    }
    if (Number(req.headers['content-length'] || 0) > MAX_BODY) {
      res.writeHead(413); res.end('Request too large'); return;
    }
    let size = 0;
    const chunks = [];
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      for await (const chunk of req) {
        size += chunk.length;
        if (size > MAX_BODY) { res.writeHead(413); res.end('Request too large'); return; }
        chunks.push(chunk);
      }
    }
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (value !== undefined && key.toLowerCase() !== 'cf-connecting-ip') headers.set(key, Array.isArray(value) ? value.join(', ') : value);
    }
    // On Render this is commonly the proxy address; do not trust a client-supplied IP.
    headers.set('cf-connecting-ip', req.socket.remoteAddress || 'unknown');
    const proto = req.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http';
    const url = new URL(req.url || '/', `${proto}://${req.headers.host || 'localhost'}`);
    const request = new Request(url, { method: req.method, headers, ...(chunks.length ? { body: Buffer.concat(chunks) } : {}) });
    const response = await worker.fetch(request, process.env);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) Readable.fromWeb(response.body).pipe(res); else res.end();
  } catch {
    if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('服务暂不可用，请稍后重试。');
  }
});

server.listen(port, '0.0.0.0', () => console.log(`Listening on ${server.address().port}`));
