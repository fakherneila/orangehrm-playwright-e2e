import { test as setup, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const authFile = path.resolve(".auth/admin.json");

setup("authenticate as Admin", async ({ page }) => {
  const username = process.env.ADMIN_USER;
  const password = process.env.ADMIN_PASS;

  if (!username || !password) {
    throw new Error("ADMIN_USER and ADMIN_PASS must be defined in .env");
  }

  await page.goto("/web/index.php/auth/login");

  await page.locator('input[name="username"]').fill(username);
  await page.locator('input[name="password"]').fill(password);

  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/dashboard/);

  // Ensure the directory exists before saving authentication state.
  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  // Save cookies and local storage.
  await page.context().storageState({ path: authFile });

  console.log("Admin authentication state saved successfully.");
});
