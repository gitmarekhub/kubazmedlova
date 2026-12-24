// Skrývání headeru na desktopu – reaguje na skutečný scroll,
// takže funguje pro kolečko, klávesnici i tažení scrollbaru.
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  const isDesktop = () => window.innerWidth > 990;
  const THRESHOLD = 8;
  let lastY = window.scrollY;

  // Když stránku posouvá kliknutí na kotvu (ne návštěvník), menu zůstane vidět.
  // Zámek se uvolní, jakmile posun doběhne, nebo když návštěvník začne sám.
  let anchorScroll = false;
  let timer;

  function lock(wait) {
    anchorScroll = true;
    header.classList.remove("hidden");
    clearTimeout(timer);
    timer = setTimeout(unlock, wait);
  }

  function unlock() {
    clearTimeout(timer);
    anchorScroll = false;
    lastY = window.scrollY;
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => lock(400));
  });

  // Příchod z jiné stránky rovnou na sekci, např. index.html#projekty
  if (window.location.hash) lock(1000);

  ["wheel", "touchmove"].forEach((type) => {
    window.addEventListener(type, () => anchorScroll && unlock(), {
      passive: true,
    });
  });

  window.addEventListener(
    "scroll",
    () => {
      const y = Math.max(0, window.scrollY);

      if (anchorScroll) {
        lock(200); // posun ještě běží
        return;
      }

      if (!isDesktop() || y < 100) {
        header.classList.remove("hidden");
        lastY = y;
        return;
      }

      if (Math.abs(y - lastY) < THRESHOLD) return;
      header.classList.toggle("hidden", y > lastY);
      lastY = y;
    },
    { passive: true },
  );

  // Při pohybu klávesou Tab musí být menu vidět
  header.addEventListener("focusin", () => header.classList.remove("hidden"));
});
