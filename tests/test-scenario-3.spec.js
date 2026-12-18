const { test, expect } = require("../lambdatest-setup");

test.describe("Input Form Submit", () => {
  test("Validate form submission with all fields", async ({ page }) => {
    await page.goto("https://www.testmuai.com/selenium-playground/");
    await page.getByText("Input Form Submit").click();
    const msg = page.locator("#name");
    await expect(msg).toHaveAttribute("required", "");
    await page.waitForLoadState("networkidle");
    const name = page.locator("#name");
    await name.pressSequentially("Prashant", { delay: 80 });
    await page.getByLabel("Email").pressSequentially("psomayajula@email.com", { delay: 80 });
    await page.getByPlaceholder("Password").pressSequentially("prashantSomu@88", { delay: 80 });
    await page.getByPlaceholder("Company").pressSequentially("TestMu AI Corp", { delay: 80 });
    await page.getByPlaceholder("Website").pressSequentially("https://www.testmuai.com", { delay: 80 });
    await page.locator('select[name="country"]').selectOption({ label: "United Kingdom" });
    await page.getByPlaceholder("City").pressSequentially("London", { delay: 80 });
    await page.locator("#inputAddress1").pressSequentially("Croydon", { delay: 80 });
    await page.getByPlaceholder("Address 2").pressSequentially("HS23", { delay: 80 });
    await page.locator('input[id="inputState"]').pressSequentially("London", { delay: 80 });
    await page.getByPlaceholder("Zip code").pressSequentially("SW16", { delay: 80 });
    await page.getByRole("button", { name: "Submit" }).click();
    const successMessage = page.locator(".success-msg");
    await expect(successMessage).toContainText("Thanks for contacting us, we will get back to you shortly.");
  });
});
