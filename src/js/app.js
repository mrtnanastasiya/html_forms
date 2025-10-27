// TODO: write code here

import Popover from "../js/popover/popover.js";
import "../js/popover/popover.css";

document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".button-popover");
  if (!button) {
    console.error("Кнопка .button-popover не найдена!");
    return;
  }

  const popover = new Popover(
    button,
    "Popover Title",
    "And here's some amazing content. It's very engaging. Right?",
  );
  
  window.popoverInstance = popover;
});
