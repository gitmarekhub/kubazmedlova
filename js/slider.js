// Úvodní porovnání výkres / vizualizace
document.addEventListener("DOMContentLoaded", () => {
  const compare = document.querySelector(".compare");
  if (!compare) return;

  const range = compare.querySelector("input");
  const update = () => compare.style.setProperty("--pos", `${range.value}%`);

  range.addEventListener("input", update);
  // Po tažení myší vrátit klávesnici stránce (PageDown a šipky zase scrollují)
  range.addEventListener("pointerup", () => range.blur());
  update();
});
