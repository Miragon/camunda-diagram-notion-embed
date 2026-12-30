import { expect, test } from "@playwright/test";
import { CamundaUrl } from "../../site/camunda-url.js";
import { OfflineWeb } from "./offline-web.js";

const BLOCKED = /violates the following Content Security Policy directive/;

let blockedMessages;

test.beforeEach(async ({ context, page }) => {
  blockedMessages = [];
  page.on("console", (message) => {
    if (BLOCKED.test(message.text())) blockedMessages.push(message.text());
  });
  await new OfflineWeb().connect(context);
});

test("the page loads its styles, scripts and images", async ({ page }) => {
  await page.goto(OfflineWeb.PAGE_URL);
  await page.getByRole("button", { name: "Generate" }).click();

  await expect(page.getByRole("alert")).toHaveText("Please paste a share URL.");
  await expect(page.getByRole("button", { name: "Generate" })).toHaveCSS("background-color", "rgb(0, 230, 118)");
  expect(blockedMessages).toEqual([]);
});

for (const host of CamundaUrl.HOSTS) {
  test(`the browser loads a diagram from ${host}`, async ({ page }) => {
    await page.goto(`${OfflineWeb.PAGE_URL}?u=https://${host}/embed/1`);

    await expect(page.frameLocator("iframe").getByText(OfflineWeb.FOREIGN_CONTENT)).toBeVisible();
    expect(blockedMessages).toEqual([]);
  });
}

test("the browser blocks a foreign frame even without the check in the page", async ({ page }) => {
  await page.goto(OfflineWeb.PAGE_URL);
  await page.locator("iframe").evaluate((iframe) => {
    iframe.src = "https://foreign.example/";
    iframe.classList.remove("hide");
  });

  await expect.poll(() => blockedMessages.join()).toContain("frame-src");
  await expect(page.frameLocator("iframe").getByText(OfflineWeb.FOREIGN_CONTENT)).toBeHidden();
});
