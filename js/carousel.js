// ── PHOTOSWIPE LIGHTBOX ──────────────────────────────────────
// Každý <a class="shot"> v .gallery otevře velký obrázek.
// Rozměry se čtou z data-w / data-h, takže se nic nestahuje předem.
document.addEventListener("DOMContentLoaded", () => {
  const pswp = document.querySelector(".pswp");

  document.querySelectorAll(".gallery").forEach((galleryEl) => {
    const shots = Array.from(galleryEl.querySelectorAll(".shot"));

    shots.forEach((shot, i) => {
      shot.addEventListener("click", (e) => {
        if (typeof PhotoSwipe === "undefined") return; // odkaz otevře obrázek
        e.preventDefault();

        const items = shots.map((s) => ({
          src: s.getAttribute("href"),
          w: Number(s.dataset.w),
          h: Number(s.dataset.h),
        }));

        const gallery = new PhotoSwipe(pswp, PhotoSwipeUI_Default, items, {
          index: i,
          bgOpacity: 0.95,
          showHideOpacity: true,
          closeOnScroll: false,
          history: false,
          shareEl: false,
          maxSpreadZoom: 4,
          getDoubleTapZoom: (isMouseClick, item) => {
            if (isMouseClick) return item.initialZoomLevel < 0.7 ? 1 : 1.5;
            return item.initialZoomLevel < 0.7 ? 1 : 1.33;
          },
          showAnimationDuration: 200,
          hideAnimationDuration: 200,
        });
        gallery.init();
      });
    });
  });
});
