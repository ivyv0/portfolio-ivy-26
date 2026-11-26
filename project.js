/* Ivy Vo — project pages: scroll reveal + back to top */

const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
  });
}, { threshold: .1 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

document.querySelector(".to-top").addEventListener("click", e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* swipeable carousels: arrow buttons + counter */
document.querySelectorAll(".p-carousel").forEach(car => {
  const track = car.querySelector(".p-car-track");
  const slides = [...track.querySelectorAll("img")];
  const count = car.querySelector(".p-car-count");
  const step = () => slides[0].getBoundingClientRect().width + 16;
  car.querySelectorAll(".p-car-btn").forEach(btn =>
    btn.addEventListener("click", () => track.scrollBy({ left: step() * btn.dataset.dir, behavior: "smooth" })));
  track.addEventListener("scroll", () => {
    const i = Math.min(slides.length, Math.round(track.scrollLeft / step()) + 1);
    count.textContent = `${i} / ${slides.length}`;
  }, { passive: true });
});
