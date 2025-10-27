/**
 * Класс для управления попвером
 */
export default class Popover {
  constructor(button, title, content) {
    this.button = button;
    this.title = title;
    this.content = content;
    this.popoverElement = null;
    this.init();
  }

  /**
   * Инициализация попвера
   */
  init() {
    // Отключаем стандартное поведение формы
    this.button.addEventListener("click", (e) => {
      e.preventDefault();
      this.togglePopover();
    });

    // Создаем элемент попвера
    this.createPopover();
  }

  /**
   * Создание DOM-элемента попвера
   */
  createPopover() {
    const container = document.querySelector(".popover-container");

    this.popoverElement = document.createElement("div");
    this.popoverElement.className = "popover";

    this.popoverElement.innerHTML = `
      <div class="popover__title">${this.title}</div>
      <div class="popover__content">${this.content}</div>
    `;

    container.appendChild(this.popoverElement);
  }

  /**
   * Переключение видимости попвера
   */
  togglePopover() {
    if (this.popoverElement.classList.contains("show")) {
      this.hidePopover();
    } else {
      this.showPopover();
    }
  }

  /**
   * Отображение попвера с центрированием
   */

  showPopover() {
    // Получаем координаты кнопки
    const buttonRect = this.button.getBoundingClientRect();
    const containerRect = document
      .querySelector(".popover-container")
      .getBoundingClientRect();

    // Центрируем попвер относительно кнопки
    const popoverWidth = this.popoverElement.offsetWidth;
    const left =
      buttonRect.left -
      containerRect.left +
      (buttonRect.width - popoverWidth) / 2;

    this.popoverElement.style.left = `${left}px`;
    this.popoverElement.style.top = `${buttonRect.bottom + 8}px`;

    this.popoverElement.classList.add("show");
  }

  /**
   * Скрытие попвера
   */
  hidePopover() {
    this.popoverElement.classList.remove("show");
  }

  /**
   * Удаление попвера (для очистки)
   */
  destroy() {
    if (this.popoverElement) {
      this.popoverElement.remove();
    }
  }
}
