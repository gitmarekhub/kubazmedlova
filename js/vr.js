// Tlačítka místností vedle virtuální prohlídky
document.addEventListener("DOMContentLoaded", () => {
  const frame = document.querySelector(".vr-wrapper iframe");
  const buttons = document.querySelectorAll(".vr-rooms button");
  if (!frame || !buttons.length) return;

  // Prohlídka je náročná, načte se až když se k ní návštěvník blíží
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      frame.src = frame.dataset.src;
      observer.disconnect();
    },
    { rootMargin: "800px 0px" },
  );
  observer.observe(frame);

  const rooms = document.querySelector(".vr-rooms");

  // Na mobilu jsou místnosti v jednom řádku – aktivní se posune doprostřed
  function centerButton(button) {
    rooms.scrollTo({
      left: button.offsetLeft - (rooms.clientWidth - button.offsetWidth) / 2,
      behavior: "smooth",
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      frame.contentWindow.postMessage({ vrGo: button.dataset.scene }, "*");
    });
  });

  // Celá obrazovka na iPhonu: prohlídka se roztáhne přes celé okno
  const wrapper = frame.parentElement;

  function setFull(open) {
    wrapper.classList.toggle("is-full", open);
    document.body.classList.toggle("vr-open", open);
    frame.contentWindow.postMessage({ vrFull: open }, "*");
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && wrapper.classList.contains("is-full")) {
      setFull(false);
    }
  });

  // Prohlídka hlásí, kde se návštěvník právě nachází
  window.addEventListener("message", (e) => {
    if (e.source !== frame.contentWindow || !e.data) return;
    if (e.data.vrFull === "toggle") {
      setFull(!wrapper.classList.contains("is-full"));
      return;
    }
    if (!e.data.vrScene) return;
    buttons.forEach((button) => {
      const scenes = (button.dataset.also || "").split(" ");
      const isCurrent =
        button.dataset.scene === e.data.vrScene ||
        scenes.includes(e.data.vrScene);
      button.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      if (isCurrent) centerButton(button);
    });
  });
});
