// node test.js
const assert = require('node:assert');
const { readFileSync, writeFileSync, mkdtempSync } = require('node:fs');
const { join } = require('node:path');

const tmp = join(mkdtempSync(join(require('node:os').tmpdir(), 'sin-scroll-')), 'f.cjs');
writeFileSync(tmp, readFileSync(join(__dirname, 'sin-scroll.user.js')));
const { destino, sinRebote, tocaPausa, PASE_MS } = require(tmp);

const casos = {
  // bloqueado
  'https://www.instagram.com/reels/': '/direct/inbox/',
  'https://www.instagram.com/reels/ABC_1-x/?igsh=z': '/p/ABC_1-x/',
  'https://m.youtube.com/shorts/dQw4w9WgXcQ?feature=share': '/watch?v=dQw4w9WgXcQ',
  'https://www.youtube.com/shorts/': '/',
  'https://www.instagram.com/Reels/': '/direct/inbox/',
  'https://www.instagram.com//reels//ABC/': '/p/ABC/',
  'https://m.youtube.com/shorts/abc&list=xyz': '/watch?v=abc',
  'https://m.youtube.com/shorts/%2F%2Fmalo.com': '/',
  // permitido
  'https://www.instagram.com/': null,
  'https://www.instagram.com/direct/inbox/': null,
  'https://www.instagram.com/p/ABC/': null,
  'https://www.instagram.com/reelsfan/': null,
  'https://www.instagram.com/alguien/reels/': null,
  'https://m.youtube.com/watch?v=dQw4w9WgXcQ': null,
  'https://m.youtube.com/results?search_query=shorts': null,
  'https://noinstagram.com/reels/': null,
};
for (const [url, esperado] of Object.entries(casos)) {
  assert.strictEqual(destino(url), esperado, url);
  // el destino nunca vuelve a estar bloqueado (evita bucles de redirección)
  if (esperado) assert.strictEqual(destino(new URL(esperado, url).href), null, `bucle: ${url}`);
}
const ya = 1_800_000_000_000;
assert.strictEqual(tocaPausa(0, ya), true, 'primera vez');
assert.strictEqual(tocaPausa(NaN, ya), true, 'dato dañado');
assert.strictEqual(tocaPausa(ya - PASE_MS + 1, ya), false, 'dentro del pase');
assert.strictEqual(tocaPausa(ya - PASE_MS, ya), true, 'pase vencido');
assert.strictEqual(tocaPausa(ya + 1, ya), true, 'reloj atrasado a propósito');
assert.strictEqual(sinRebote('/watch?v=a', null, ya), '/watch?v=a', 'primera redirección');
assert.strictEqual(sinRebote('/watch?v=a', { a: '/watch?v=a', t: ya - 400 }, ya), '/', 'rebote en YouTube');
assert.strictEqual(sinRebote('/p/a/', { a: '/p/a/', t: ya - 400 }, ya), '/direct/inbox/', 'rebote en Instagram');
assert.strictEqual(sinRebote('/watch?v=b', { a: '/watch?v=a', t: ya - 400 }, ya), '/watch?v=b', 'otro video');
assert.strictEqual(sinRebote('/watch?v=a', { a: '/watch?v=a', t: ya - 60_000 }, ya), '/watch?v=a', 'el mismo, más tarde');
// Userscripts guarda el archivo con el @name: si no coinciden, actualizar deja dos copias.
assert.match(readFileSync(join(__dirname, 'sin-scroll.user.js'), 'utf8'), /^\/\/ @name +sin-scroll$/m);
// La extensión de Android usa este mismo archivo: versión y sitios no se pueden separar.
const script = readFileSync(join(__dirname, 'sin-scroll.user.js'), 'utf8');
const manifest = require('./android/extension/manifest.json');
assert.strictEqual(manifest.version, script.match(/^\/\/ @version +(\S+)$/m)[1]);
assert.deepStrictEqual(manifest.content_scripts[0].matches, [...script.matchAll(/^\/\/ @match +(\S+)$/gm)].map((m) => m[1]));
console.log(`ok: ${Object.keys(casos).length} casos`);
