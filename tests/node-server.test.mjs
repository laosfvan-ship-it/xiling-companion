import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

test('Node server serves the site, byte ranges, and the companion API', async () => {
  const child = spawn(process.execPath, ['server/node-server.mjs'], { env: { ...process.env, PORT: '0', LLM_PUBLIC_ENABLED: 'false' }, stdio: ['ignore', 'pipe', 'pipe'] });
  try {
    const [output] = await once(child.stdout, 'data');
    const port = Number(/Listening on (\d+)/.exec(output.toString())?.[1]);
    assert.ok(port);
    const base = `http://127.0.0.1:${port}`;
    let r = await fetch(base + '/healthz');
    assert.equal(r.status, 200);
    assert.equal(await r.text(), 'ok');
    r = await fetch(base + '/');
    assert.equal(r.status, 200);
    assert.match(await r.text(), /西泠印社/);
    r = await fetch(base + '/assets/audio/v03/seg_01_01.m4a', { headers: { range: 'bytes=0-99' } });
    assert.equal(r.status, 206);
    assert.equal((await r.arrayBuffer()).byteLength, 100);
    r = await fetch(base + '/api/companion/supplement', { method: 'POST', headers: { 'content-type': 'application/json', origin: base }, body: JSON.stringify({ current_poi_id: 'poi_01_shemen', question: '介绍一下' }) });
    assert.equal((await r.json()).source, 'curated');
    r = await fetch(base + '/api/companion/supplement', { method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://elsewhere.example' }, body: '{}' });
    assert.equal(r.status, 403);
  } finally {
    child.kill();
  }
});
