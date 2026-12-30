import { expect, test } from "@playwright/test";
import { OfflineWeb } from "./offline-web.js";

const DIAGRAM_ID = "278e2057-3af8-4900-8855-d517e0830e5e";
const SHARE_URL = `https://modeler.camunda.io/share/${DIAGRAM_ID}`;
const EMBED_URL = `https://modeler.camunda.io/embed/${DIAGRAM_ID}`;

test.beforeEach(({ context }) => new OfflineWeb().connect(context));

test("a generated link opens the diagram in the iframe", async ({ page }) => {
  await page.goto(OfflineWeb.PAGE_URL);
  await page.getByLabel("Paste your share URL").fill(SHARE_URL);
  await page.getByRole("button", { name: "Generate" }).click();
  const notionLink = await page.getByLabel("Embed this URL in Notion").inputValue();

  await page.goto(notionLink);

  await expect(page.locator("iframe")).toBeVisible();
  await expect(page.locator("iframe")).toHaveAttribute("src", EMBED_URL);
  await expect(page.frameLocator("iframe").getByText(OfflineWeb.FOREIGN_CONTENT)).toBeVisible();
  await expect(page.getByRole("heading")).toBeHidden();
});

test("a refused embed address shows the message and leaves the iframe empty", async ({ page }) => {
  await page.goto(`${OfflineWeb.PAGE_URL}?u=http://modeler.camunda.io/embed/${DIAGRAM_ID}`);

  await expect(page.getByRole("alert")).toHaveText("This embed link isn't a valid https:// URL.");
  await expect(page.locator("iframe")).toBeHidden();
  await expect(page.locator("iframe")).toHaveAttribute("src", "");
});

test("the address of a foreign site shows the message and leaves the iframe empty", async ({ page }) => {
  await page.goto(`${OfflineWeb.PAGE_URL}?u=https://foreign.example/embed/${DIAGRAM_ID}`);

  await expect(page.getByRole("alert")).toContainText("Only diagrams from Camunda 8 SaaS can be embedded");
  await expect(page.locator("iframe")).toBeHidden();
  await expect(page.locator("iframe")).toHaveAttribute("src", "");
});

test("a refused share link shows the message and no result", async ({ page }) => {
  await page.goto(OfflineWeb.PAGE_URL);
  await page.getByLabel("Paste your share URL").fill("https://modeler.camunda.io/diagrams/1");
  await page.getByRole("button", { name: "Generate" }).click();

  await expect(page.getByRole("alert")).toContainText("This is not a share link.");
  await expect(page.getByLabel("Embed this URL in Notion")).toBeHidden();
});
