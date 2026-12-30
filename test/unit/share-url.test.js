import assert from "node:assert/strict";
import { test } from "node:test";
import { InvalidUrlError } from "../../site/invalid-url-error.js";
import { ShareUrl } from "../../site/share-url.js";

const DIAGRAM_ID = "278e2057-3af8-4900-8855-d517e0830e5e";
const EMBED_URL = `https://modeler.camunda.io/embed/${DIAGRAM_ID}`;

test("turns a share link into the embed link", () => {
  assert.equal(new ShareUrl(`https://modeler.camunda.io/share/${DIAGRAM_ID}`).toEmbedUrl(), EMBED_URL);
});

test("keeps an embed link", () => {
  assert.equal(new ShareUrl(EMBED_URL).toEmbedUrl(), EMBED_URL);
});

test("asks for a link when the input is empty", () => {
  assert.throws(() => new ShareUrl(""), new InvalidUrlError("Please paste a share URL."));
});

test("refuses an address without https://", () => {
  const refusal = new InvalidUrlError("The URL must be a valid https:// link.");
  assert.throws(() => new ShareUrl(`http://modeler.camunda.io/share/${DIAGRAM_ID}`), refusal);
});

test("refuses a Camunda page that is not a share link", () => {
  assert.throws(() => new ShareUrl(`https://modeler.camunda.io/diagrams/${DIAGRAM_ID}`), {
    constructor: InvalidUrlError,
    message: /^This is not a share link\./,
  });
});

test("refuses a share link of a foreign site", () => {
  assert.throws(() => new ShareUrl(`https://foreign.example/share/${DIAGRAM_ID}`), {
    constructor: InvalidUrlError,
    message: /^Only diagrams from Camunda 8 SaaS can be embedded/,
  });
});
