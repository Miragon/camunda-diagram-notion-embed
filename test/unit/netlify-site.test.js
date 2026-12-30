import assert from "node:assert/strict";
import { test } from "node:test";
import { CamundaUrl } from "../../site/camunda-url.js";
import { NetlifySite } from "../netlify-site.js";

const { headers } = new NetlifySite();
const directives = new Map(
  headers["Content-Security-Policy"].split("; ").map((directive) => {
    const [name, ...sources] = directive.split(" ");
    return [name, sources];
  }),
);

test("the browser may frame exactly the hosts the page accepts", () => {
  const acceptedOrigins = CamundaUrl.HOSTS.map((host) => `https://${host}`);
  assert.deepEqual(directives.get("frame-src").toSorted(), acceptedOrigins.toSorted());
});

test("everything not listed is blocked", () => {
  assert.deepEqual(directives.get("default-src"), ["'none'"]);
});

test("Notion may embed the page", () => {
  assert.equal(directives.has("frame-ancestors"), false);
  assert.equal(
    Object.keys(headers).some((name) => name.toLowerCase() === "x-frame-options"),
    false,
  );
});
