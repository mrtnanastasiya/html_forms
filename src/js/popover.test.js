/**
 * @jest-environment jsdom
 */

import Popover from "./popover/popover.js";

describe("Testing Popover class", () => {
  let button;
  let popover;

  beforeEach(() => {
    // Создаём необходимую DOM-структуру
    document.body.innerHTML = `
      <div class="popover-container"></div>
      <form class="form-popover">
        <button class="button-popover" type="button">Click to toggle popover</button>
      </form>
    `;

    // Имитируем DOMContentLoaded
    window.dispatchEvent(new window.Event("DOMContentLoaded"));

    button = document.querySelector(".button-popover");
    popover = new Popover(button, "Test Title", "Test Content");
  });

  afterEach(() => {
    if (popover) {
      popover.destroy();
    }
  });

  test("должен создать попвер при инициализации", () => {
    expect(popover.popoverElement).not.toBeNull();
    expect(popover.popoverElement.className).toBe("popover");
    expect(
      document.querySelector(".popover-container .popover"),
    ).not.toBeNull();
  });

  test("должен отображать попвер при клике на кнопку", () => {
    button.click();

    expect(popover.popoverElement.classList.contains("show")).toBe(true);
    expect(popover.popoverElement.style.left).not.toBe("");
    expect(popover.popoverElement.style.top).not.toBe("");
  });

  test("должен скрывать попвер при повторном клике", () => {
    button.click(); // показать
    button.click(); // скрыть

    expect(popover.popoverElement.classList.contains("show")).toBe(false);
  });

  test("должен корректно центрировать попвер относительно кнопки", () => {
    const buttonRect = button.getBoundingClientRect();
    const popoverWidth = 314; // из кода

    button.click();

    const expectedLeft =
      buttonRect.left - (popoverWidth - button.offsetWidth) / 2;
    const expectedTop = buttonRect.bottom - 230;

    expect(parseInt(popover.popoverElement.style.left)).toBeCloseTo(
      expectedLeft,
      0,
    );
    expect(parseInt(popover.popoverElement.style.top)).toBeCloseTo(
      expectedTop,
      0,
    );
  });

  test("должен удалять попвер при вызове destroy()", () => {
    popover.destroy();

    expect(popover.popoverElement).toBeNull();
    expect(document.querySelector(".popover")).toBeNull();
  });

  test("не должен создавать попвер, если контейнер .popover-container отсутствует", () => {
    // Удаляем контейнер
    const container = document.querySelector(".popover-container");
    container.remove();

    const newPopover = new Popover(button, "Title", "Content");

    expect(newPopover.popoverElement).toBeNull(); // Не создан
  });
});
