/* Ivy Vo — hamburger menu (shown on iPad and phone, see style.css) */
(() => {
  const btn = document.querySelector(".menu-btn");
  const menu = document.getElementById("menu");
  if (!btn || !menu) return;
  const label = btn.querySelector(".menu-btn-label");

  function setOpen(open) {
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.setAttribute("aria-hidden", !open);
    label.textContent = open ? "Close" : "Menu";
  }

  btn.addEventListener("click", () => setOpen(!document.body.classList.contains("menu-open")));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
  // close it if the screen gets wide enough for the normal menu
  window.matchMedia("(min-width: 1025px)").addEventListener("change", e => { if (e.matches) setOpen(false); });
})();
