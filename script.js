const $ = (selector) => document.querySelector(selector);
let size = 16;

function main() {
  const container = $(".container");
  container.style.width = `calc(${size} * 40px + 2rem)`;

  generateSquares(size);
}

function generateSquares(size) {
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      const square = document.createElement("div");
      square.classList.add("square");

      square.addEventListener("mouseenter", () => {
        if (square.classList.contains("hovered")) {
          square.style.backgroundColor = increaseColorOpacity(square, 0.1);
          return;
        }

        square.style.backgroundColor = getRandomRgba(0.1);
        square.style.border = "none";
        square.classList.add("hovered");
      });

      $(".container").append(square);
    }
  }
}

function getRandomRgba(alpha) {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function increaseColorOpacity(element, step) {
  const currentBg = window.getComputedStyle(element).backgroundColor;

  const values = currentBg.match(/[\d.]+/g).map(Number);
  const [r, g, b, a = 1] = values;

  const newAlpha = Math.min(1, a + step);

  element.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${newAlpha})`;
}

main();
