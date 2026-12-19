import { test, expect } from "@playwright/test";

test("hero, navigation and content", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Full-Stack AI Engineer");
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.screenshot({ path: "test-results/compact.png" });
  await page.getByRole("button", { name: "Explore layers" }).click();
  await expect(page.locator("#layers strong")).toHaveText("Intelligence");
  await page.getByRole("button", { name: "Data", exact: true }).click();
  await expect(page.locator("#layers strong")).toHaveText("Data");
  await page.screenshot({ path: "test-results/inspect.png" });
  await page.keyboard.press("Escape");
  await expect(page.locator("#layers")).toBeHidden();
  await page.locator(".rows summary").nth(1).click();
  await expect(page.locator(".rows details[open] a")).toHaveCount(4);
  await page.getByText("View projects", { exact: true }).click();
  await expect(page.locator("#work h2")).toBeInViewport();
  const cards = page.locator(".gallery .project");
  await expect(cards).toHaveCount(10);
  await page.screenshot({ path: "test-results/project.png" });
  for (const [label, count] of [
    ["enterprise", 7],
    ["hackathon", 1],
    ["personal", 2],
    ["all", 10],
  ] as const) {
    await page
      .locator(".filters button")
      .filter({ hasText: new RegExp(label, "i") })
      .click();
    await expect(cards).toHaveCount(count);
  }
  await page.locator("input").fill("angular");
  await expect(cards.first()).toContainText("CITI");
  await page
    .locator(".filters button")
    .filter({ hasText: /personal/i })
    .click();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(cards).toHaveCount(10);
  await page.locator("#citi-bank-loyalty").click();
  await expect(
    page.getByRole("heading", { name: "Architecture" }),
  ).toBeVisible();
  await page.getByText("All projects").click();
  await page.getByText("Just Saying Hi", { exact: true }).click();
  await expect(page.getByText("Email me")).toHaveAttribute(
    "href",
    /Just%20Saying/,
  );
  await page.locator(".intro a").last().click();
  await expect(page.getByText("Print / Save PDF")).toBeVisible();
  expect(errors).toEqual([]);
});
for (const [index, id] of [
  "whatelse",
  "sgv-school-app",
  "agco-shopfloor",
].entries()) {
  test("case walkthrough " + id, async ({ page }) => {
    await page.goto("/work/" + id + "#walkthrough");
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await expect(page).toHaveURL(/product-2$/);
    if (index === 1)
      await expect(page.locator(".phone")).toContainText("Payment received");
    await page.getByRole("button", { name: "Architecture" }).click();
    await page.locator(".diagram button").last().click();
    await expect(page).toHaveURL(
      new RegExp("system-" + (index === 2 ? 3 : 4) + "$"),
    );
    await page.reload();
    await expect(page.locator(".diagram button").last()).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await page.screenshot({ path: "test-results/diagram-" + index + ".png" });
    await page.getByRole("button", { name: "Replay" }).click();
    await expect(
      page.getByRole("button", { name: "Previous stage" }),
    ).toBeDisabled();
    await page.locator(".bottom a").last().click();
    await expect(page.locator(".study-cover")).toBeVisible();
  });
}
test("small screens and keyboard navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.screenshot({ path: "test-results/mobile.png" });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.locator("nav a").first().click();
  await expect(page.locator("nav")).toBeHidden();
  await page.locator(".gallery a").first().click();
  await page.locator("a[href='#walkthrough']").click();
  await page.getByRole("button", { name: "Architecture" }).click();
  await page.screenshot({ path: "test-results/mobile-step.png" });
  for (const path of [
    "/",
    "/resume",
    "/work/horizon-pharma-amgen",
    "/work/whatelse",
    "/work/sgv-school-app",
    "/work/agco-shopfloor",
  ]) {
    await page.goto(path);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 820 });
      const overflow = await page.evaluate(() =>
        Array.from(
          document.querySelectorAll("a,button,summary,h1,h2,p,select,input"),
        )
          .filter((el) => el.getBoundingClientRect().right > innerWidth + 1)
          .map((e) => e.textContent),
      );
      expect(overflow, path + " " + width).toEqual([]);
    }
  }
});
test("3D scene changes on a layer selection", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/?renderPosters");
  await expect(page.locator(".stage .loaded canvas")).toBeVisible({
    timeout: 15000,
  });
  await page.waitForTimeout(1600);
  const capture = () =>
    page
      .locator(".stage canvas")
      .evaluate((el) => (el as HTMLCanvasElement).toDataURL().length);
  const before = await capture();
  await page.getByRole("button", { name: "Explore layers" }).click();
  await page.waitForTimeout(1100);
  expect(await capture()).not.toEqual(before);
  await page.getByRole("button", { name: "Close layers" }).click();
  await page.waitForTimeout(850);
  await page.locator(".stage canvas").click();
  await expect(page.locator("#layers")).toBeVisible();
});
