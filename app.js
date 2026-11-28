document.querySelector("form").onsubmit = (e) => {
  e.preventDefault();
  const { count, min, max, unique } = Object.fromEntries(
    new FormData(e.target),
  );
  const size = max - min + 1,
    result = document.querySelector("output");
  if (size <= 0 || (unique && size < count)) {
    result.textContent = "Ajuste o intervalo.";
    return;
  }
  const picks = [],
    used = new Set();
  while (picks.length < count) {
    const n = Number(min) + Math.floor(Math.random() * size);
    if (!unique || !used.has(n)) {
      used.add(n);
      picks.push(n);
    }
  }
  result.textContent = picks.join(" · ");
};
