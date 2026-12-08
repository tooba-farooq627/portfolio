import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, relative, join } from 'node:path';
import assert from 'node:assert/strict';

const output = resolve('dist');
const base = '/portfolio/';
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const results = await Promise.all(entries.map(entry => entry.isDirectory() ? walk(join(directory, entry.name)) : join(directory, entry.name)));
  return results.flat();
}
const files = await walk(output);
const pages = files.filter(file => file.endsWith('.html'));
assert.equal(pages.length, 8, 'Expected home, five projects, AuctionNow and 404');
const titles = new Set();
let checkedLinks = 0;
for (const file of pages) {
  const html = await readFile(file, 'utf8');
  const name = relative(output, file);
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${name}: one main heading`);
  assert(!/lookin|getlookin\.com/i.test(html), `${name}: superseded employer content`);
  assert(html.includes('data-theme="light"'), `${name}: fresh loads must start in light mode`);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title && !titles.has(title), `${name}: unique title`);
  titles.add(title);
  assert(/name="description"/.test(html), `${name}: description missing`);
  assert(/rel="canonical"/.test(html), `${name}: canonical missing`);
  for (const image of html.matchAll(/<img\b[^>]*>/g)) {
    assert(/\balt=/.test(image[0]) && /\bwidth=/.test(image[0]) && /\bheight=/.test(image[0]), `${name}: image requires alt text and intrinsic size`);
  }
  const documentUrl = new URL(`${base}${name}`, 'https://portfolio.test');
  for (const attribute of html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)) {
    const raw = attribute[1].replaceAll('&amp;', '&');
    if (/^(mailto:|tel:|data:|https?:\/\/)/.test(raw)) continue;
    const address = new URL(raw, documentUrl);
    assert(address.pathname.startsWith(base), `${name}: URL escaped the GitHub Pages base: ${raw}`);
    let target = resolve(output, decodeURIComponent(address.pathname.slice(base.length)));
    assert(target === output || target.startsWith(`${output}/`), `${name}: invalid target`);
    const info = await stat(target).catch(() => null);
    assert(info, `${name}: missing ${raw}`);
    if (info.isDirectory()) target = join(target, 'index.html');
    await stat(target);
    if (address.hash && target.endsWith('.html')) {
      const targetHtml = await readFile(target, 'utf8');
      const hash = decodeURIComponent(address.hash.slice(1));
      assert(targetHtml.includes(`id="${hash}"`), `${name}: missing anchor ${raw}`);
    }
    checkedLinks++;
  }
}
const magnatic = await readFile(join(output, 'projects/magnatic/index.html'), 'utf8');
assert(magnatic.includes('data-explorer-fallback') && magnatic.includes('Inside multimodal generation') && magnatic.includes('My contributions'), 'Magnatic requires accessible architecture and contribution content');
const auction = await readFile(join(output, 'work/auctionnow/index.html'), 'utf8');
assert(auction.includes('data-explorer-fallback') && auction.includes('data-architecture-explorer'), 'Architecture requires progressive enhancement and fallback');
assert((await readFile(join(output, 'sitemap.xml'), 'utf8')).includes('/portfolio/work/auctionnow/'), 'Sitemap must include AuctionNow');
assert((await stat(join(output, 'resume.pdf'))).size > 1000, 'Résumé file is missing');
console.log(`Verified ${pages.length} static pages, ${checkedLinks} internal links/assets, image dimensions, metadata, résumé and architecture fallback.`);
