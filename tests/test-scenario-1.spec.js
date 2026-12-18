const { test, expect } = require("../lambdatest-setup");

test.describe("Simple Form Demo Validation", () => {
  test("Validate simple form message display", async ({ page }) => {
    await page.goto("https://www.testmuai.com/selenium-playground/");
    await page.getByText("Simple Form Demo").click();
    await page.waitForTimeout(5000);
    await expect(page).toHaveURL(/simple-form-demo/);
    const userMessage = "Welcome to TestMu AI";
    await page.waitForLoadState("networkidle");
    await page.getByPlaceholder("Please enter your Message").fill(userMessage);
    await page.getByRole("button", { name: "Get Checked Value" }).click();
    await expect(page.locator("#message")).toHaveText(userMessage);
  });
});

