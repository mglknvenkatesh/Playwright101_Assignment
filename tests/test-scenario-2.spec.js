const { test, expect } = require("../lambdatest-setup");

test.describe("Drag & Drop Sliders", () => {
  test("Drag slider from default 15 to 95 and Validate", async ({ page }) => {
    await page.goto("https://www.testmuai.com/selenium-playground/");
    await page.getByText("Drag & Drop Sliders").click();

    const sliderElement = page.locator("//h4[contains(text(),'Default value 15')]/following-sibling::div");
    const slider = sliderElement.locator("input[type='range']");
    const rValue = sliderElement.locator("output");
    await expect(rValue).toHaveText("15");

    const sBoundingBox = await slider.boundingBox();
    if (!sBoundingBox) throw new Error("Slider box not found");

    const { x, y, width, height } = sBoundingBox;
    const startX = x + width * 0.15;
    const centerY = y + height / 2;
    const targetX = x + width * 0.95;
    await page.mouse.click(startX, centerY);
    await page.mouse.down();
    const steps = 20;
    for (let i = 1; i <= steps; i++) {
      const currentX = startX + ((targetX - startX) * i) / steps;
      await page.mouse.move(currentX, centerY);    }
    await page.mouse.up();

    let cValue = parseInt((await rValue.textContent()) || "0");
    const maxAttempts = 100;
    let attempts = 0;

    while (cValue !== 95 && attempts < maxAttempts) {
      await slider.focus();
      if (cValue < 95) {
        await page.keyboard.press("ArrowRight");
      } else {
        await page.keyboard.press("ArrowLeft");
      }
      cValue = parseInt((await rValue.textContent()) || "0");
      attempts++;
    }

    await expect(rValue).toHaveText("95");
  });
});
