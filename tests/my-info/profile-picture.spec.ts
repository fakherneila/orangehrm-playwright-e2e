import { test, expect } from "../../fixtures/test";
import { MyInfoPage } from "../../pages/MyInfoPage";

// 1x1 transparent PNG
const PNG_1X1 = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);

test(
  "MI-02: ESS user uploads a profile picture",
  { tag: "@regression" },
  async ({ browser, systemUser }) => {
    // Separate context without the Admin session: we act as the ESS user
    const context = await browser.newContext({ storageState: undefined });
    try {
      const page = await context.newPage();
      const myInfo = new MyInfoPage(page);

      await myInfo.login(systemUser.username, systemUser.password);
      await page.goto(`/web/index.php/pim/viewPhotograph/empNumber/${systemUser.empNumber}`);

      await page
        .locator("input[type='file']")
        .setInputFiles({ name: "avatar.png", mimeType: "image/png", buffer: PNG_1X1 });
      await page.getByRole("button", { name: "Save" }).click();

      await expect(page.locator(".oxd-toast")).toContainText("Success");
    } finally {
      await context.close();
    }
  },
);
