import { test, expect } from "../../fixtures/test";
import { MyInfoPage } from "../../pages/MyInfoPage";

test.describe("My Info", () => {
  test(
    "MI-01: ESS user edits own contact details and they persist",
    { tag: "@regression" },
    async ({ browser, systemUser }) => {
      // Contexte sans la session Admin : on agit comme l'utilisateur ESS
      const context = await browser.newContext({ storageState: undefined });
      try {
        const page = await context.newPage();
        const myInfo = new MyInfoPage(page);
        const street = `QA Street ${Date.now().toString(36)}`;

        await myInfo.login(systemUser.username, systemUser.password);
        await myInfo.gotoContactDetails(systemUser.empNumber);

        await myInfo.field("Street 1").fill(street);
        await expect(myInfo.field("Street 1")).toHaveValue(street);

        const response = await myInfo.save();
        // Diagnostic : la rue doit bien partir dans la requête
        expect(response.request().postData() ?? "").toContain(street);

        await myInfo.reloadContactDetails();
        await expect(myInfo.field("Street 1")).toHaveValue(street);
      } finally {
        await context.close();
      }
    },
  );
});
