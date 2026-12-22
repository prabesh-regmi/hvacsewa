// Run after building to catch broken public paths and duplicate metadata.
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {siteRoot} from './seo.mjs';
import copy from './search-copy.mjs';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const read = file => readFileSync(file,'utf8');
const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(urls).size,urls.length,'Duplicate sitemap URL');
assert.equal(urls.length,Object.keys(copy).length,'Sitemap and search copy differ');
assert(read('robots.txt').includes('Sitemap: '+siteRoot+'sitemap.xml'));
for (const path of ['', 'services/', 'projects/', 'about-us/', 'contact-us/']) {
  assert(urls.includes(siteRoot+path),'Missing original URL '+path);
}
const titles = new Set(), descriptions = new Set();
const links = new Map();
for (const url of urls) {
  assert(url.startsWith(siteRoot) && !/[?#]/.test(url),url);
  const file = url.slice(siteRoot.length) + (url.endsWith('/') ? 'index.html' : '');
  const html = read(file);
  function one(pattern) {
    const matches = [...html.matchAll(pattern)];
    assert.equal(matches.length,1,file+' expected one '+pattern);
    return matches[0][1];
  }
  one(/<h1\b[^>]*>(.+?)<\/h1>/gs);
  const title = one(/<title>(.+?)<\/title>/g);
  const description = one(/<meta name="description" content="([^"]+)"/g);
  assert(!titles.has(title) && !descriptions.has(description),'Repeated metadata on '+file);
  titles.add(title);
  descriptions.add(description);
  assert.equal(one(/<link rel="canonical" href="([^"]+)"/g),url);
  assert.equal(one(/<meta property="og:url" content="([^"]+)"/g),url);
  assert.equal(one(/<meta property="og:title" content="([^"]+)"/g),title);
  assert.equal(one(/<meta property="og:description" content="([^"]+)"/g),description);
  const image = one(/<meta property="og:image" content="([^"]+)"/g);
  assert(image.startsWith(siteRoot) && existsSync(image.slice(siteRoot.length)),file);
  const graph = JSON.parse(one(/<script type="application\/ld\+json">(.+?)<\/script>/gs))['@graph'];
  const page = graph.find(item=>item['@id']===url+'#webpage');
  assert.equal(page.url,url);
  const business = graph.find(item=>item['@type']==='HVACBusiness');
  assert.equal(business.address.addressCountry,'NP');
  if (url!==siteRoot) {
    const trail = page.breadcrumb.itemListElement;
    assert.equal(trail.at(-1).item,url);
    assert(trail.every(({item})=>urls.includes(item)),file);
  }
  if (/^services\/(?!index\.html)/.test(file)) {
    const service = graph.find(item=>item['@type']==='Service');
    assert.equal(service.provider['@id'],business['@id']);
    assert.equal(service.url,url);
  }
  links.set(url,[]);
  for (const [,href] of html.matchAll(/<a\b[^>]* href="([^"]+)"/g)) {
    const target = new URL(href,url);
    if (!target.href.startsWith(siteRoot)) continue;
    target.search = target.hash = '';
    assert(urls.includes(target.href),file+' links to '+target.href);
    links.get(url).push(target.href);
  }
}
const reached = new Set([siteRoot]);
for (const url of reached) for (const target of links.get(url)) reached.add(target);
assert.equal(reached.size,urls.length,'Some pages cannot be reached from the homepage');
console.log('Verified metadata, structured data, sitemap and internal links for '+urls.length+' pages.');
