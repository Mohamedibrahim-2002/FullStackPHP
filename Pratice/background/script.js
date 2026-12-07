// 1. Define the array of colors
const colors = [
  "#ffadad",
  "#ffd6a5",
  "#fdffb6",
  "#caffbf",
  "#9bf6ff",
  "#bdb2ff",
];
let currentIndex = 0;

// 2. Select the button
const button = document.getElementById("colorBtn");

button.addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * colors.length);
  document.body.style.backgroundColor = colors[randomIndex];
});
