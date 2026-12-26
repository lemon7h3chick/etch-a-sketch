const $ = (selector) => document.querySelector(selector);

const container = $(".container");
const newGrid = $(".new-grid");
const dimension = $(".dimension");

generateSquares(16);

newGrid.addEventListener("click", () => {
  const input = prompt("Enter new grid size (1-100):");

  if (input === null) return;

  const trimmed = input.trim();
  const newSize = Number(trimmed);

  if (trimmed === "" || Number.isNaN(newSize)) {
    alert("That's not a number! Please enter digits only.");
    return;
  }

  if (!Number.isInteger(newSize) || newSize < 1 || newSize > 100) {
    alert("Number out of range! Please enter a whole number from 1 to 100.");
    return;
  }

  generateSquares(newSize);
});

function generateSquares(size) {
  dimension.textContent = `${size}x${size}`;
  container.style.width = `calc(${size} * 40px + 2rem)`;
  container.innerHTML = "";

  for (let i = 0; i < size * size; i++) {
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
