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

    // Если контейнер не найден — не создаём попвер
    if (!container) {
      console.warn(
        "Контейнер .popover-container не найден. Попвер не будет создан.",
      );
      return;
    }

    this.popoverElement = document.createElement("div");
    this.popoverElement.className = "popover";

    this.popoverElement.innerHTML = `
    <div class="popover__title">${this.title}</div>
    <div class="popover__content">${this.content}</div>
  `;

    container.append(this.popoverElement);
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
    const button = this.button;
    console.log(buttonRect);

    //  const containerRect = document
    //   .querySelector(".popover-container")
    //   .getBoundingClientRect();
    //   console.log(containerRect);

    // Центрируем попвер относительно кнопки
    const popoverWidth = 314;

    const left = buttonRect.left - (popoverWidth - button.offsetWidth) / 2;

    this.popoverElement.style.left = `${left}px`;

    this.popoverElement.style.top = `${buttonRect.bottom - 230}px`;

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
      this.popoverElement.remove(); // Удалили элемент из Dom
      this.popoverElement = null; // Обнуляем ссылку
    }
  }
}
