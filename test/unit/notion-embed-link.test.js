import assert from "node:assert/strict";
import { test } from "node:test";
import { InvalidUrlError } from "../../site/invalid-url-error.js";
import { NotionEmbedLink } from "../../site/notion-embed-link.js";

const PAGE_URL = "https://page.example/";
const EMBED_URL = "https://modeler.camunda.io/embed/278e2057-3af8-4900-8855-d517e0830e5e";
const NOTION_LINK = `${PAGE_URL}?u=${encodeURIComponent(EMBED_URL)}`;

test("creates the link for Notion from the embed address", () => {
  assert.equal(new NotionEmbedLink(new URL(`${PAGE_URL}?old=1#top`)).create(EMBED_URL), NOTION_LINK);
});

test("reads the embed address back from a link", () => {
  const link = new NotionEmbedLink(new URL(NOTION_LINK));
  assert.equal(link.requestsEmbed, true);
  assert.equal(link.requestedEmbedUrl, EMBED_URL);
});

test("requests no embed without ?u=", () => {
  assert.equal(new NotionEmbedLink(new URL(PAGE_URL)).requestsEmbed, false);
});

test("refuses an address without https://", () => {
  const link = new NotionEmbedLink(new URL(`${PAGE_URL}?u=javascript:alert(1)`));
  assert.throws(() => link.requestedEmbedUrl, new InvalidUrlError("This embed link isn't a valid https:// URL."));
});

test("refuses the address of a foreign site", () => {
  const link = new NotionEmbedLink(new URL(`${PAGE_URL}?u=https://foreign.example/embed/1`));
  assert.throws(() => link.requestedEmbedUrl, {
    constructor: InvalidUrlError,
    message: /^Only diagrams from Camunda 8 SaaS can be embedded/,
  });
});

test("refuses a Camunda page that is not an embed link", () => {
  const link = new NotionEmbedLink(new URL(`${PAGE_URL}?u=${EMBED_URL.replace("embed", "share")}`));
  assert.throws(() => link.requestedEmbedUrl, {
    constructor: InvalidUrlError,
    message: /^This is not a Camunda embed link\./,
  });
});
