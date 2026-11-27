/* =========================================================
   Ivy Vo — parallax on scroll (no libraries)

   1. Landing: IVY and VO drift apart and sink slower than the
      page, the centre text fades up and out.
   2. Any element with data-speed="0.1" moves vertically,
      data-speed-x="0.1" moves horizontally, relative to scroll.
      Negative numbers move the other way.
   3. Images inside cards/figures slide inside their frame.

   Uses the CSS `translate` / `scale` properties so it never
   fights with existing hover or reveal transforms.
   ========================================================= */
(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const INNER = ".works .media:not(.media--mock) img";   // portrait and project images are never zoomed or cropped   // project-page images are never zoomed or cropped
  const reel = document.getElementById("reel");
  let items = [];

  function collect() {
    items = [...document.querySelectorAll("[data-speed], [data-speed-x], " + INNER)].map(el => ({
      el,
      inner: el.matches(INNER),
      sy: parseFloat(el.dataset.speed) || 0,
      sx: parseFloat(el.dataset.speedX) || 0,
      ty: 0
    }));
    items.forEach(it => { if (it.inner) it.el.style.scale = "1.16"; });
  }

  function update() {
    const H = window.innerHeight;

    // 1. landing
    if (reel) {
      const sp = Math.min(1, Math.max(0, window.scrollY / reel.offsetHeight));
      reel.style.setProperty("--sp", sp.toFixed(4));
    }

    // 2 + 3. everything else
    for (const it of items) {
      const host = it.inner ? it.el.parentElement : it.el;
      const r = host.getBoundingClientRect();
      const top = r.top - (it.inner ? 0 : it.ty);           // ignore our own offset
      if (top > H + 200 || top + r.height < -200) continue;  // off-screen
      const p = (top + r.height / 2 - H / 2) / H;            // -1 (above) … 1 (below)
      if (it.inner) {
        it.el.style.translate = `0 ${(-p * 7).toFixed(2)}%`;
      } else {
        if (window.innerWidth < 900) {            // no text drift on phones/tablets
          if (it.ty) { it.ty = 0; it.el.style.translate = ""; }
          continue;
        }
        it.ty = p * it.sy * H;
        it.el.style.translate = `${(p * it.sx * H).toFixed(1)}px ${it.ty.toFixed(1)}px`;
      }
    }
  }

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { update(); ticking = false; });
  };

  collect();
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  // the work list can be re-drawn (Grid/List/Feed/Full), so re-collect then
  document.querySelectorAll(".view-btn").forEach(b =>
    b.addEventListener("click", () => setTimeout(() => { collect(); update(); }, 360)));
})();
