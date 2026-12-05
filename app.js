import { drawNumbers } from "./src/application/drawNumbers.mjs";
document.querySelector("form").onsubmit = (e) => {
  e.preventDefault();
  const output = document.querySelector("output");
  try {
    output.textContent = drawNumbers(
      Object.fromEntries(new FormData(e.target)),
    ).join(" · ");
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    output.textContent = "Ajuste o intervalo.";
  }
};
