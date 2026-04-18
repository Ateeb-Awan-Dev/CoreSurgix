import { test, expect } from "@playwright/test";

test("home page loads with CoreSurgix title", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/CoreSurgix/);
});
