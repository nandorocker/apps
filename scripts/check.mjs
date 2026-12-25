import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { installLinks, validateConfig } from '../templates/shell.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'docs');
const config = JSON.parse(await readFile(path.join(root, 'site.config.json'), 'utf8'));
validateConfig(config);
const htmlFiles = ['index.html', 'cleanmarks/index.html', 'cleanmarks/privacy/index.html'];
let references = 0;
const missing = new Set();
for (const file of htmlFiles) {
  const html = await readFile(path.join(dist, file), 'utf8');
  assert.match(html, /<html lang="en">/);
  assert.match(html, /name="viewport"/);
  assert.match(html, /class="skip-link" href="#main"/);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${file}: exactly one h1`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, `${file}: unique IDs`);
  for (const [, attr, value] of html.matchAll(/\b(href|src)="([^"]+)"/g)) {
    assert.notEqual(value, '#', `${file}: no dummy links`);
    if (value.startsWith('https://')) { new URL(value); continue; }
    assert.ok(value.startsWith('./') || value.startsWith('../') || value.startsWith('#'), `${file}: unexpected ${attr} ${value}`);
    const resolved = new URL(value, `https://local.test/${file}`);
    const pathname = resolved.pathname;
    const hash = resolved.hash.slice(1);
    const target = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
    const targetPath = path.join(dist, target);
    let exists = true;
    await access(targetPath).catch(() => { exists = false; missing.add(value); });
    if (hash && exists) {
      const targetHtml = await readFile(targetPath, 'utf8');
      assert.ok(targetHtml.includes(`id="${hash}"`), `${file}: missing fragment ${value}`);
    }
    references++;
  }
  assert.ok(html.includes(`href="${config.origin}/${file.replace(/index\.html$/, '')}"`), 'canonical URL');
}
const privacyHtml = await readFile(path.join(dist, 'cleanmarks/privacy/index.html'), 'utf8');
for (const phrase of ['privacy policy', 'does not collect', 'Deleted Bookmarks', 'storage.local', 'Google Fonts', 'github.com/nandorocker/cleanmarks/issues']) assert.ok(privacyHtml.includes(phrase), `Privacy page missing: ${phrase}`);
const product = await readFile(path.join(dist, 'cleanmarks/index.html'), 'utf8');
for (const phrase of ['Keep the gems.', 'Actual Cleanmarks interface with example bookmarks.', 'Likely dead', 'Needs review', 'Redirected', 'Deleted Bookmarks', 'Permanent deletion', 'contact the bookmarked sites directly', 'Example scan found 288 dead bookmarks', 'id="phase"', 'How to install']) assert.ok(product.includes(phrase), `Missing required content: ${phrase}`);
const configured = Object.values(config.apps.cleanmarks.browsers).filter(Boolean);
assert.equal((product.match(/class="install"/g) || []).length, configured.length);
for (const url of configured) assert.ok(product.includes(`href="${url.replaceAll('&', '&amp;')}"`));
const links = installLinks({ firefox: 'https://example.com/firefox?x=1&y=2', chrome: null, safari: null });
assert.match(links, /<a class="install" href="https:\/\/example.com\/firefox\?x=1&amp;y=2"/);
assert.equal((links.match(/<a /g) || []).length, 1);
for (const invalid of ['http://example.com', 'javascript:alert(1)', '', 'https://user:pass@example.com']) assert.throws(() => validateConfig({ ...config, apps: { cleanmarks: { browsers: { firefox: invalid, chrome: null, safari: null } } } }));
const css = await readFile(path.join(dist, 'cleanmarks/cleanmarks.css'), 'utf8');
assert.match(css, /prefers-reduced-motion:\s*reduce/);
const js = await readFile(path.join(dist, 'cleanmarks/archive.js'), 'utf8');
assert.doesNotMatch(js, /fetch\(|XMLHttpRequest|setInterval/);
if (config.customDomainEnabled) assert.equal((await readFile(path.join(dist, 'CNAME'), 'utf8')).trim(), new URL(config.origin).hostname);
else await assert.rejects(access(path.join(dist, 'CNAME')));
await access(path.join(dist, '.nojekyll'));
assert.equal(missing.size, 0, `Missing local targets: ${[...missing].join(', ')}. Supply assets, rebuild, then rerun check.`);
console.log(`Checks passed: three pages, ${references} local references, product copy, metadata, download links, config validation, animation constraints and Pages files.`);
