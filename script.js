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

      $(".container").append(square);
    }
  }
}

main();
