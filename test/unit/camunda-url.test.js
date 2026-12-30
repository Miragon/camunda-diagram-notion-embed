import assert from "node:assert/strict";
import { test } from "node:test";
import { CamundaUrl } from "../../site/camunda-url.js";
import { InvalidUrlError } from "../../site/invalid-url-error.js";

const DIAGRAM_ID = "278e2057-3af8-4900-8855-d517e0830e5e";
const NOT_HTTPS = "not https";

for (const host of ["hub.camunda.io", "modeler.camunda.io", "modeler.cloud.camunda.io"]) {
  test(`accepts share and embed links on ${host}`, () => {
    const embedUrl = `https://${host}/embed/${DIAGRAM_ID}`;
    const shareLink = new CamundaUrl(`https://${host}/share/${DIAGRAM_ID}`, NOT_HTTPS);
    const embedLink = new CamundaUrl(embedUrl, NOT_HTTPS);
    assert.deepEqual([shareLink.isShareLink, shareLink.isEmbedLink], [true, false]);
    assert.deepEqual([embedLink.isShareLink, embedLink.isEmbedLink], [false, true]);
    assert.equal(shareLink.toEmbedUrl(), embedUrl);
    assert.equal(embedLink.toEmbedUrl(), embedUrl);
  });
}

for (const origin of ["https://MODELER.Camunda.IO", "https://modeler.camunda.io:443"]) {
  test(`accepts ${origin}, another spelling of the same host`, () => {
    const link = new CamundaUrl(`${origin}/embed/${DIAGRAM_ID}`, NOT_HTTPS);
    assert.equal(link.toEmbedUrl(), `https://modeler.camunda.io/embed/${DIAGRAM_ID}`);
  });
}

for (const origin of [
  "https://foreign.example",
  "https://modeler.camunda.io.foreign.example",
  "https://foreign-modeler.camunda.io",
  "https://foreign.modeler.camunda.io",
  "https://camunda.io",
  "https://cawemo.com",
  "https://modeler.camunda.io.",
  "https://modeler.camunda.io:8443",
  "https://modeler.camunda.io@foreign.example",
  "https://user@modeler.camunda.io",
  "https://user:secret@modeler.camunda.io",
  "https://foreign.example\\@modeler.camunda.io",
]) {
  test(`refuses ${origin}`, () => {
    assert.throws(() => new CamundaUrl(`${origin}/embed/${DIAGRAM_ID}`, NOT_HTTPS), {
      constructor: InvalidUrlError,
      message: /^Only diagrams from Camunda 8 SaaS can be embedded/,
    });
  });
}

test("refuses an address without https:// with the given message", () => {
  const address = `http://modeler.camunda.io/embed/${DIAGRAM_ID}`;
  assert.throws(() => new CamundaUrl(address, NOT_HTTPS), new InvalidUrlError(NOT_HTTPS));
});

for (const path of [
  "/",
  "/embed",
  "/embed/",
  `/diagrams/${DIAGRAM_ID}`,
  `/login/embed/${DIAGRAM_ID}`,
  `/embed/${DIAGRAM_ID}/../../login`,
  "/embed/..%2Flogin",
  `/login?next=/embed/${DIAGRAM_ID}`,
]) {
  test(`takes ${path} for neither a share nor an embed link`, () => {
    const link = new CamundaUrl(`https://modeler.camunda.io${path}`, NOT_HTTPS);
    assert.deepEqual([link.isShareLink, link.isEmbedLink], [false, false]);
  });
}
