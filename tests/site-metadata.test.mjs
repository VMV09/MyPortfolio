import test from "node:test";
import assert from "node:assert/strict";
import { normalizeSiteUrl, pageMetadata, publishedPaths } from "../src/data/siteMetadata.js";
import { renderPageHtml, renderSitemap } from "../scripts/site-html.mjs";

const template = '<html><head><title>Old</title><meta name="description" content="Old" /></head><body><div id="root"></div></body></html>';

test("each published detail path has its own share metadata", () => {
  for (const pathname of publishedPaths) {
    const page = pageMetadata(pathname);
    const html = renderPageHtml(template, pathname, "https://portfolio.example");
    assert.ok(page.indexable);
    assert.ok(html.includes(`href="https://portfolio.example${pathname}"`));
    assert.ok(html.includes('property="og:title"'));
    assert.ok(html.includes('name="twitter:card"'));
    assert.equal((html.match(/<title>/g) || []).length, 1);
    assert.equal((html.match(/name="description"/g) || []).length, 1);
  }
});

test("missing pages are not indexed or assigned a canonical URL", () => {
  const html = renderPageHtml(template, "/missing", "https://portfolio.example");
  assert.ok(html.includes("noindex,follow"));
  assert.ok(!html.includes('rel="canonical"'));
});

test("sitemap includes every published route once", () => {
  const xml = renderSitemap("https://portfolio.example");
  assert.equal((xml.match(/<loc>/g) || []).length, publishedPaths.length);
  for (const pathname of publishedPaths) assert.ok(xml.includes(`<loc>https://portfolio.example${pathname}</loc>`));
});

test("production origin validation rejects credentials and invalid canonical bases", () => {
  assert.equal(normalizeSiteUrl("https://portfolio.example/"), "https://portfolio.example");
  assert.equal(normalizeSiteUrl(""), "");
  for (const url of ["http://portfolio.example", "https://user:password@portfolio.example", "https://portfolio.example/path", "https://portfolio.example/?query=1", "not a URL"]) {
    assert.throws(() => normalizeSiteUrl(url));
  }
});
