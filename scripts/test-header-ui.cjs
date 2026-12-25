// Source/release contracts; native geometry is checked separately in browser QA.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const root = path.resolve(__dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'app.config.json'), 'utf8'));
const targets = process.argv.includes('--source-only') ? ['src/index.template.html'] :
  ['src/index.template.html', 'dist/index.html', 'dist/index.self-extract.html', 'reveal-sheet.html'];
for (const target of targets) {
  let html = fs.readFileSync(path.join(root, target), 'utf8');
  if (target.includes('self-extract') && !html.includes('class="brand-name"')) {
    const payload = html.match(/<script\b[^>]*id="self-extract-payload"[^>]*>([\s\S]*?)<\/script>/)?.[1]
      || html.match(/['"](H4sI[A-Za-z0-9+/=]+)['"]/)?.[1];
    assert.ok(payload, target + ': gzip payload exists');
    html = zlib.gunzipSync(Buffer.from(payload.trim(), 'base64')).toString('utf8');
  }
  const css = html.match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
  assert.doesNotMatch(html.match(/<header\b[\s\S]*?<\/header>/)[0], /version-badge|versionBadge/, target);
  const token = target.startsWith('src/') ? '<!--BK:VERSION-->' : config.version;
  assert.ok(html.match(/<footer\b[\s\S]*?<\/footer>/)[0].includes(token), target);
  assert.ok(html.match(/<dialog\b[^>]*data-bk-panel="help"[\s\S]*?<\/dialog>/)[0].includes(token), target);
  console.log('PASS header UI: ' + target);
}
