document.addEventListener("DOMContentLoaded", () => {
  const mobileMenu = document.getElementById("mobile-menu");
  const hamburger = document.querySelector(".hamburger");
  const menuLinks = document.querySelectorAll(".menu a");
  const sections = document.querySelectorAll("section[id]");

  function setMenu(open) {
    mobileMenu.classList.toggle("active", open);
    hamburger.classList.toggle("is-open", open);
    hamburger.setAttribute("aria-expanded", open ? "true" : "false");
    hamburger.setAttribute("aria-label", open ? "Zavřít menu" : "Otevřít menu");
    document.body.classList.toggle("menu-open", open);
  }

  hamburger.addEventListener("click", () => {
    setMenu(!mobileMenu.classList.contains("active"));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("active")) {
      setMenu(false);
      hamburger.focus();
    }
  });

  // Přechod z mobilní šířky na desktop s otevřeným menu
  window.addEventListener("resize", () => {
    if (window.innerWidth > 990) setMenu(false);
  });

  // Aktivní položka se počítá jen na úvodní stránce
  if (!document.getElementById("uvod")) return;

  function updateActiveLink() {
    let current = "";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 160) current = section.id;
    });

    // Úplně dole je vždy aktivní poslední sekce
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4;
    if (atBottom) current = sections[sections.length - 1].id;

    menuLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${current}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();
});
