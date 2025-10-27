//import puppeteer from "puppeteer";
import { launch } from "puppeteer";

describe("Popover functionality", () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await launch({
      headless: false, // включить визуальный режим для отладки
      slowMo: 50, // замедлить выполнение для визуализации
    });
    page = await browser.newPage();
    await page.goto("http://localhost:3000/");
  });

  afterAll(async () => {
    await browser.close();
  });

  it("should display popover on button click", async () => {
    await page.click(".button-popover");

    const popover = await page.$(".popover");
    expect(popover).not.toBeNull();

    const title = await page.$eval(".popover__title", (el) => el.innerText);
    expect(title).toContain("Popover Title");

    const content = await page.$eval(".popover__content", (el) => el.innerText);
    expect(content).toContain(
      "And here's some amazing content. It's very engaging. Right?",
    );
  });

  it("should center popover horizontally relative to button", async () => {
    await page.click(".button-popover");

    const [buttonRect, popoverRect] = await Promise.all([
      page.evaluate(
        (el) => el.getBoundingClientRect(),
        await page.$(".button-popover"),
      ),
      page.evaluate(
        (el) => el.getBoundingClientRect(),
        await page.$(".popover"),
      ),
    ]);

    const buttonCenter = buttonRect.left + buttonRect.width / 2;
    const popoverCenter = popoverRect.left + popoverRect.width / 2;

    expect(Math.abs(buttonCenter - popoverCenter)).toBeLessThan(5); // допуск 5px
  });

  it("should hide popover on second click", async () => {
    await page.click(".button-popover"); // открыть
    await page.click(".button-popover"); // закрыть

    const isHidden = await page.$eval(
      ".popover",
      (el) => getComputedStyle(el).display === "none",
    );
    expect(isHidden).toBe(true);
  });

  it("should have correct popover position", async () => {
    await page.click(".button-popover");

    const [buttonRect, popoverRect] = await Promise.all([
      page.evaluate(
        (el) => el.getBoundingClientRect(),
        await page.$(".button-popover"),
      ),
      page.evaluate(
        (el) => el.getBoundingClientRect(),
        await page.$(".popover"),
      ),
    ]);

    // Проверяем вертикальное позиционирование
    expect(popoverRect.bottom).toBeLessThan(buttonRect.top);
    expect(popoverRect.bottom).toBeCloseTo(buttonRect.top - 8, 1); // проверка отступа 8px

    // Проверяем горизонтальное позиционирование
    expect(popoverRect.left).toBeGreaterThanOrEqual(0);
    expect(popoverRect.right).toBeLessThanOrEqual(page.viewport().width);
  });
});
