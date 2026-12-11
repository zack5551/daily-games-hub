import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.localStorage.clear());
});

test("home loads with the lineup and navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("One shot each");
  await expect(page.getByTestId("game-card-rare-crimes")).toBeVisible();
  await expect(page.getByTestId("game-card-hooked")).toBeVisible();
  await page.screenshot({ path: `test-results/home-${test.info().project.name}.png`, fullPage: true });
});

test("plays a full Rare Crimes case and locks it for the day", async ({ page }) => {
  await page.goto("/play/rare-crimes");
  await page.screenshot({ path: `test-results/rc-intro-${test.info().project.name}.png` });
  await page.getByTestId("rc-start").click();
  const answers = ["mudroom", "taxidermist", "expired coupon", "shrek", "last pierogi", "one croc", "zamboni"];
  for (const [i, a] of answers.entries()) {
    await page.getByTestId("rc-input").fill(a);
    if (i === 0) await page.screenshot({ path: `test-results/rc-prompt-${test.info().project.name}.png` });
    await page.getByTestId("rc-submit").click();
    await expect(page.getByTestId("rc-tier")).toBeVisible();
    if (i === 0) await page.screenshot({ path: `test-results/rc-reveal-${test.info().project.name}.png` });
    await page.getByTestId("rc-next").click();
  }
  await expect(page.getByTestId("rc-story")).toContainText("mudroom");
  await expect(page.getByTestId("rc-share")).toContainText("(provisional)");
  await page.screenshot({ path: `test-results/rc-summary-${test.info().project.name}.png`, fullPage: true });

  // Reload: still the finished case, no second ranked attempt.
  await page.reload();
  await expect(page.getByTestId("rc-story")).toBeVisible();
  await expect(page.getByTestId("rc-start")).toHaveCount(0);

  // Home reflects the played game.
  await page.goto("/");
  await expect(page.getByTestId("game-card-rare-crimes")).toContainText("Played");
});

test("a prompt times out after 20 seconds", async ({ page }) => {
  test.setTimeout(45_000);
  await page.goto("/play/rare-crimes");
  await page.getByTestId("rc-start").click();
  await expect(page.getByTestId("rc-tier")).toHaveText("Time's up", { timeout: 25_000 });
});

test("sports league selection and coming-soon routes", async ({ page }) => {
  await page.goto("/sports");
  await page.getByRole("radio", { name: /MLB/ }).click();
  await expect(page.getByRole("heading", { name: "MLB games" })).toBeVisible();
  await page.screenshot({ path: `test-results/sports-${test.info().project.name}.png`, fullPage: true });
  await page.goto("/play/hooked");
  await expect(page.getByRole("heading", { name: "HOOKED!" })).toBeVisible();
});
