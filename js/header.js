document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");

  const isDesktop = () => window.innerWidth > 990;

  window.addEventListener(
    "wheel",
    (e) => {
      if (!isDesktop()) return;

      if (e.deltaY > 0) header.classList.add("hidden");
      if (e.deltaY < 0) header.classList.remove("hidden");
    },
    { passive: true }
  );
});
