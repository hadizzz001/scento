import { test } from 'node:test';
import assert from 'node:assert/strict';
import robots from './app/robots.js';
import sitemap from './app/sitemap.js';
import {shopMetadata} from './app/seo-launch-policy.mjs';
test('unknown and preview deploys fail closed', () => {
  for (const context of [undefined, 'deploy-preview', 'branch-deploy', 'dev']) {
    if (context === undefined) delete process.env.CONTEXT;
    else process.env.CONTEXT = context;
    assert.equal(robots().rules.disallow, '/');
    assert.deepEqual(sitemap(), []);
    assert.deepEqual(shopMetadata().robots, {index:false, follow:false});
    assert.equal(shopMetadata().alternates, undefined);
  }
});
test('production gets dedicated Shop snippet and only exact approved crawl targets', () => {
  process.env.CONTEXT = 'production';
  const urls = sitemap().map(x => x.url);
  assert.equal(urls.length, 5);
  assert.equal(new Set(urls).size, 5);
  assert.ok(urls.every(x => new URL(x).origin === 'https://scentodiitalia.com'));
  assert.equal(robots().rules.allow, '/');
  assert.equal(robots().sitemap, 'https://scentodiitalia.com/sitemap.xml');
  assert.equal(shopMetadata().alternates.canonical, urls[1]);
  assert.match(shopMetadata().title.absolute, /35 mL Perfume in Lebanon/);
  assert.match(shopMetadata().description, /from \$5/);
  assert.doesNotMatch(JSON.stringify(urls), /SDI[LGU]\d{3}|checkout|api\//);
});
