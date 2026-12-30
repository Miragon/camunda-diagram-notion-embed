import assert from "node:assert/strict";
import { test } from "node:test";
import { HttpsUrl } from "../../site/https-url.js";
import { InvalidUrlError } from "../../site/invalid-url-error.js";

test("parses an https:// address", () => {
  assert.equal(HttpsUrl.parse("https://modeler.camunda.io/share/1", "refused").hostname, "modeler.camunda.io");
});

for (const address of ["http://modeler.camunda.io/share/1", "javascript:alert(1)", "modeler.camunda.io", "", null]) {
  test(`refuses ${JSON.stringify(address)} with the given message`, () => {
    assert.throws(() => HttpsUrl.parse(address, "refused"), new InvalidUrlError("refused"));
  });
}
