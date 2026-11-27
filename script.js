/* =========================================================
   Ivy Vo — Portfolio
   Plain JavaScript, no frameworks, no build step.
   ========================================================= */

/* ---------------------------------------------------------
   1. YOUR PROJECTS
   Same images and pages as the original ivyvo.nl.
   Edit this list to change the work section AND the
   motion reel.
   If an image can't be found, a coloured card with the
   title is shown instead, so nothing ever looks broken.
   --------------------------------------------------------- */
const PROJECTS = [
  {
    title: "Waar Stem Jij Voor?",
    tags: "Provincie Utrecht, Everybody Likes Penguins, UX Wireframe",
    url: "provincie-utrecht.html",
    image: "img/provincie/tile.jpg",
    mockup: "desktop", screen: "img/provincie/desktop-screen.jpg", url2: "provincie-utrecht.nl",
    tint: "#EC0000", ink: "#fff"
  },
  {
    title: "Schneider Electric",
    tags: "Everybody Likes Penguins, Motion, Social",
    url: "schneider-electric.html",
    image: "img/schneider/thumb.jpg",
    tint: "#0B2A21", ink: "#5BF65A"
  },
  {
    title: "Holy Moly",
    tags: "Everybody Likes Penguins, Web Design, UI",
    url: "holy-moly.html",
    image: "img/holymoly/tile.jpg",
    mockup: "phone", screen: "img/holymoly/phone-screen.jpg",
    tint: "#2851EB", ink: "#E1F66B"
  },
  {
    title: "The Morning Brew",
    tags: "Visual Interface, Dashboard UI",
    url: "themorningbrew.html",
    image: "img/work/themorningbrew.png",
    mockup: "desktop", screen: "img/work/themorningbrew.png", url2: "themorningbrew.coffee", bg: "#C9B79C",
    tint: "#F6F3EC", ink: "#000"
  },
  {
    title: "Living Above, Surviving Below",
    tags: "Visual Storytelling, Typography",
    url: "parasite.html",
    image: "img/work/parasite-project.jpeg",
    mockup: "desktop", screen: "img/work/parasite-project.jpeg", url2: "living-above-surviving-below", bg: "#1B1B1B",
    tint: "#000", ink: "#F6F3EC"
  },
  {
    title: "Poolhouse Arcade",
    tags: "Blender, 3D, Lighting",
    url: "poolhouse.html",
    image: "img/work/poolhouse2.png",
    mockup: "blender", screen: "img/work/poolhouse2.png", file: "poolhouse_arcade.blend",
    tint: "#2B3EF7", ink: "#fff"
  },
  {
    title: "Free The Map",
    tags: "Creative Dev, Motion, Visuals",
    url: "freethemap.html",
    image: "img/work/freethemap.png",
    tint: "#FF3100", ink: "#000"
  },
  {
    title: "Aino",
    tags: "Typography, Visual Interface, Figma",
    url: "aino.html",
    image: "img/work/aino.png",
    mockup: "onepager", screens: ["img/work/aino-1.png", "img/work/aino-2.png", "img/work/aino-3.png"], bg: "#EFE7DA",
    tint: "#C4001C", ink: "#F6F3EC"
  },
  {
    title: "Public City Jazz",
    tags: "Visual Design, Responsive Design System",
    url: "vormgeving-2.html",
    image: "img/vormgeving/vormgeving2.png",
    tint: "#A7A7A7", ink: "#000"
  }
];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------
   2. HELPERS
   --------------------------------------------------------- */
function makeMedia(p, i, mock = false) {
  const wrap = document.createElement("div");
  wrap.className = "media";
  wrap.style.setProperty("--tint", p.tint || "#ddd");
  wrap.style.setProperty("--ink", p.ink || "#111");
  const fallback = `
    <div class="fallback">
      <span class="fallback-meta">${String(i + 1).padStart(2, "0")} — IV</span>
      <span class="fallback-title">${p.title}</span>
      <span class="fallback-meta">${p.tags}</span>
    </div>`;
  wrap.innerHTML = (mock && p.mockup ? mockup(p) : `<img src="${p.image}" alt="${p.title}" loading="lazy" draggable="false">`) + fallback;
  if (mock && p.mockup) {
    wrap.classList.add("media--mock", "mock-" + p.mockup);
    if (p.bg) wrap.style.setProperty("--tint", p.bg);
  }
  wrap.querySelectorAll("img").forEach(img =>
    img.addEventListener("error", () => wrap.classList.add("no-img")));
  return wrap;
}

/* mockup frames around the project images (Work section only) */
function mockup(p) {
  const img = (src, alt = p.title) => `<img src="${src}" alt="${alt}" loading="lazy" draggable="false">`;
  const bar = `<div class="mk-bar"><i></i><i></i><i></i><span>${p.url2 || ""}</span></div>`;
  switch (p.mockup) {
    case "desktop":
      return `<div class="mk mk-desk">${bar}<div class="mk-screen">${img(p.screen)}</div></div>`;
    case "phone":
      return `<div class="mk mk-phone"><div class="mk-screen"><span class="mk-island"></span>${img(p.screen)}</div></div>`;
    case "onepager":
      return `<div class="mk mk-pages">${p.screens.map((s, n) =>
        `<div class="mk-page mk-page--${n + 1}"><div class="mk-screen">${img(s, `${p.title} — part ${n + 1}`)}</div></div>`).join("")}</div>`;
    case "blender":
      return `<div class="mk mk-blend">
        <div class="mk-top"><b>${p.file || "scene.blend"}</b><span class="is-on">Layout</span><span>Shading</span><span>Rendering</span><span class="hide-mk">Compositing</span></div>
        <div class="mk-body">
          <div class="mk-tools"><i></i><i></i><i></i><i></i><i></i></div>
          <div class="mk-screen">${img(p.screen)}
            <span class="mk-gizmo"><b class="x">X</b><b class="y">Y</b><b class="z">Z</b></span>
            <span class="mk-mode">Viewport Shading · Rendered</span>
          </div>
        </div>
        <div class="mk-time"><span></span></div>
      </div>`;
  }
  return img(p.image);
}

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutExpo = t => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
const easeInOutCubic = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeInExpo = t => (t === 0 ? 0 : Math.pow(2, 10 * t - 10));

/* ---------------------------------------------------------
   3. WORK SECTION — Grid / List / Feed / Full
   --------------------------------------------------------- */
const worksEl = document.getElementById("works");
const preview = document.getElementById("hoverPreview");
document.getElementById("workCount").textContent =
  `(${String(PROJECTS.length).padStart(2, "0")})`;

function renderWorks() {
  worksEl.innerHTML = "";
  PROJECTS.forEach((p, i) => {
    const a = document.createElement("a");
    a.href = p.url;
    a.className = "work-item reveal";
    a.dataset.index = i;
    a.appendChild(makeMedia(p, i, true));
    const info = document.createElement("div");
    info.className = "work-info";
    info.innerHTML = `
      <span class="work-num">${String(i + 1).padStart(2, "0")}</span>
      <span class="work-name">${p.title}</span>
      <span class="work-tags">${p.tags}</span>`;
    a.appendChild(info);
    worksEl.appendChild(a);
  });
  observeReveals();
}

let currentView = "grid";
document.querySelectorAll(".view-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const view = btn.dataset.view;
    if (view === currentView) return;
    document.querySelectorAll(".view-btn").forEach(b => b.classList.toggle("is-active", b === btn));
    worksEl.classList.add("is-switching");
    setTimeout(() => {
      worksEl.className = `works view-${view} is-switching`;
      currentView = view;
      worksEl.querySelectorAll(".reveal").forEach(el => el.classList.add("is-in"));
      requestAnimationFrame(() => worksEl.classList.remove("is-switching"));
    }, 300);
  });
});

/* floating image preview while hovering rows in List view */
let px = 0, py = 0, tx = 0, ty = 0, previewLoop = null;
worksEl.addEventListener("mousemove", e => {
  tx = e.clientX; ty = e.clientY;
  if (currentView !== "list") return;
  const item = e.target.closest(".work-item");
  if (!item) { preview.classList.remove("is-on"); return; }
  if (preview.dataset.index !== item.dataset.index) {
    preview.dataset.index = item.dataset.index;
    preview.innerHTML = "";
    const i = +item.dataset.index;
    preview.appendChild(makeMedia(PROJECTS[i], i, true));
  }
  preview.classList.add("is-on");
  if (!previewLoop) {
    px = tx; py = ty;
    const tick = () => {
      px = lerp(px, tx, .18); py = lerp(py, ty, .18);
      preview.style.left = px + "px";
      preview.style.top = py + "px";
      previewLoop = requestAnimationFrame(tick);
    };
    tick();
  }
});
worksEl.addEventListener("mouseleave", () => {
  preview.classList.remove("is-on");
  cancelAnimationFrame(previewLoop); previewLoop = null;
});

/* ---------------------------------------------------------
   4. SCROLL REVEAL + HEADER + ACTIVE NAV
   --------------------------------------------------------- */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); revealObs.unobserve(en.target); }
  });
}, { threshold: .12 });

function observeReveals() {
  document.querySelectorAll(".reveal:not(.is-in)").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    revealObs.observe(el);
  });
}

const header = document.querySelector(".site-header");
const reel = document.getElementById("reel");
window.addEventListener("scroll", () => {
  header.classList.toggle("is-solid", window.scrollY > reel.offsetHeight - 60);
}, { passive: true });

const navLinks = document.querySelectorAll(".nav-link[data-section]");
const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const id = en.target.id;
    navLinks.forEach(l => l.classList.toggle("is-active", l.dataset.section === id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
["work", "about", "experience", "contact"].forEach(id => {
  const el = document.getElementById(id);
  if (el) sectionObs.observe(el);
});

document.querySelector(".to-top").addEventListener("click", e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});

/* ---------------------------------------------------------
   5. LANDING REEL
   "Design in Motion" slides in, a ribbon of project cards
   sweeps through 3D space, then it ends on IVY  VO.
   Plays once per visit.
   --------------------------------------------------------- */
const stage = document.getElementById("stage");
const lineA = document.querySelector(".reel-line--a");
const lineB = document.querySelector(".reel-line--b");

const RIBBON_COUNT = 14;   // cards in the ribbon
const SPACING = 0.074;     // gap between ribbon cards (0–1 of the path)
const NAME_AT = 3.3;       // second at which IVY VO appears
const END = 4.6;           // animation finished
const FLOAT_AT = 3.7;      // floating project images appear

const ribbon = [];
for (let i = 0; i < RIBBON_COUNT; i++) {
  const p = PROJECTS[i % PROJECTS.length];
  const card = document.createElement("div");
  card.className = "r-card";
  const m = makeMedia(p, i % PROJECTS.length);
  m.querySelector("img").loading = "eager";
  card.appendChild(m);
  stage.appendChild(card);
  ribbon.push(card);
}

let W = 0, H = 0, cw = 0, ch = 0;
function measure() {
  W = reel.clientWidth; H = reel.clientHeight;
  cw = W < 700 ? W * .46 : Math.min(W * .22, 380);
  ch = cw * .7;
  ribbon.forEach(c => {
    c.style.width = cw + "px";
    c.style.height = ch + "px";
    c.style.marginLeft = -cw / 2 + "px";
    c.style.marginTop = -ch / 2 + "px";
    c.firstChild.style.height = "100%";
  });
}

/* the path: in from bottom-left, swings towards the camera,
   out to the top-right */
function path(u) {
  return {
    x: W * (-0.78 + 1.6 * u),
    y: H * (0.42 - 0.95 * u) + H * 0.10 * Math.sin(Math.PI * u),
    z: 380 * Math.sin(Math.PI * clamp(u * 1.15)) - 420 * u
  };
}

function render(t) {
  const inT = easeOutExpo(seg(t, 0, 1.3));
  const outT = easeInExpo(seg(t, 2.5, 3.4));
  lineA.style.transform = `translateX(${lerp(-110, 0, inT) + outT * 110}vw)`;
  lineB.style.transform = `translateX(${lerp(110, 0, inT) - outT * 110}vw)`;

  const head = lerp(-0.05, 1 + RIBBON_COUNT * SPACING, easeInOutCubic(seg(t, 0.4, 4.5)));
  ribbon.forEach((card, i) => {
    const u = head - i * SPACING;
    if (u < -0.02 || u > 1.02) { card.style.opacity = 0; return; }
    const a = path(u), b = path(u + 0.01);
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    const ry = -Math.atan2(dz, dx) * 180 / Math.PI;
    const rz = Math.atan2(dy, Math.hypot(dx, dz)) * 180 / Math.PI;
    const fade = Math.min(seg(u, -0.02, 0.06), 1 - seg(u, 0.94, 1.02));
    card.style.opacity = fade.toFixed(3);
    card.style.transform =
      `translate3d(${a.x}px, ${a.y}px, ${a.z}px) rotateY(${ry}deg) rotateZ(${rz}deg)`;
  });

  reel.classList.toggle("is-named", t >= NAME_AT);
  if (t >= FLOAT_AT && !reel.classList.contains("is-floating")) showFloat();
}

function finish() {
  render(END + 1);
  stage.remove();
  document.querySelector(".reel-title").remove();
}

/* keep the centre text between IVY and VO; if the letters are
   too wide (e.g. no Helvetica installed) move it above them */
const centerText = document.querySelector(".center-text");
const ivy = document.querySelector(".hn-left > span");
const vo = document.querySelector(".hn-right > span");
function fitCenter() {
  reel.classList.remove("text-above");
  const gap = vo.getBoundingClientRect().left - ivy.getBoundingClientRect().right;
  if (centerText.offsetWidth + 40 > gap) reel.classList.add("text-above");
}

measure();
fitCenter();
document.fonts && document.fonts.ready.then(fitCenter);
window.addEventListener("resize", () => { measure(); fitCenter(); });

if (reduceMotion) {
  setTimeout(finish, 0);   // run after the floating tiles below are set up
} else {
  let start = null;
  const frame = now => {
    if (start === null) start = now;
    const t = (now - start) / 1000;
    render(t);
    if (t < END + .2) requestAnimationFrame(frame);
    else finish();
  };
  // give the thumbnails a moment to load before the ribbon starts
  setTimeout(() => requestAnimationFrame(frame), 250);
}

/* ---------------------------------------------------------
   5b. FLOATING PROJECTS (after the ribbon)
   Project images scattered around IVY VO, like Telescope.
   They drift a little, follow the mouse by depth and move at
   different speeds on scroll. Click one to open the project.
   --------------------------------------------------------- */
/* floating images: [project, image, x %, y %, width vw, depth 0–1] */
const FLOAT_TILES = [
  [3, "img/work/themorningbrew.png",            3, 17, 8.5, .55],
  [5, "img/work/poolhouse1.png",               15, 40, 6,   .9 ],
  [4, "img/work/parasite-project.jpeg",        22, 11, 9,   .4 ],
  [7, "img/work/aino-2.png",                   36, 21, 6.5, .75],
  [6, "img/work/freethemap.png",               50,  9, 5.5, .3 ],
  [8, "img/vormgeving/dekstop.png",            60, 25, 8,   .85],
  [4, "img/parasite/parasite-3.png",           74, 12, 7,   .5 ],
  [0, "img/provincie/tile.jpg",               86, 30, 9,   .65],
  [5, "img/work/poolhouse2.png",               91,  8, 5,   .3 ],
  [7, "img/work/aino.png",                      6, 47, 5,   .7 ],
  [1, "img/schneider/slide-1.jpg",                81, 50, 6,   .95],
  [2, "img/holymoly/tile.jpg",               44, 33, 6.5, .5 ]
];
/* phones: fewer, bigger */
const FLOAT_TILES_MOBILE = [
  [3, "img/work/themorningbrew.png",      4, 14, 26, .5],
  [4, "img/work/parasite-project.jpeg",  62, 11, 30, .4],
  [5, "img/work/poolhouse1.png",         34, 30, 22, .9],
  [6, "img/work/freethemap.png",         72, 36, 22, .7],
  [7, "img/work/aino-2.png",              6, 42, 20, .8],
  [2, "img/holymoly/tile.jpg",         40, 50, 18, .6],
  [1, "img/schneider/thumb.jpg",        10, 24, 16, .45],
  [0, "img/provincie/tile.jpg",         68, 22, 16, .55]
];

const floatLayer = document.createElement("div");
floatLayer.className = "float-layer";
reel.insertBefore(floatLayer, document.querySelector(".hero-name"));

let floatTiles = [];
function buildFloat() {
  floatLayer.innerHTML = "";
  const list = window.innerWidth < 700 ? FLOAT_TILES_MOBILE : FLOAT_TILES;
  floatTiles = list.map(([pi, img, x, y, w, d], i) => {
    const p = PROJECTS[pi];
    const a = document.createElement("a");
    a.className = "float-tile";
    a.href = p.url;
    a.style.left = x + "%";
    a.style.top = y + "%";
    a.style.width = w + "vw";
    a.style.zIndex = Math.round(d * 10);
    a.style.setProperty("--delay", (i * 0.06).toFixed(2) + "s");
    const media = makeMedia({ ...p, image: img }, pi);
    media.querySelector("img").loading = "eager";
    a.appendChild(media);
    const label = document.createElement("span");
    label.className = "float-label";
    label.textContent = p.title;
    a.appendChild(label);
    floatLayer.appendChild(a);
    return { el: a, d, seed: i * 1.7 };
  });
}
buildFloat();

let mouseX = 0, mouseY = 0, curX = 0, curY = 0, floatOn = false;
window.addEventListener("mousemove", e => {
  mouseX = e.clientX / window.innerWidth - .5;
  mouseY = e.clientY / window.innerHeight - .5;
}, { passive: true });

function floatFrame(now) {
  if (floatOn) {
    curX = lerp(curX, mouseX, .06);
    curY = lerp(curY, mouseY, .06);
    const sp = Math.min(1, window.scrollY / reel.offsetHeight);
    const t = now / 1000;
    for (const tile of floatTiles) {
      const fx = Math.sin(t * .5 + tile.seed) * 6 * tile.d;
      const fy = Math.cos(t * .4 + tile.seed) * 8 * tile.d;
      const x = -curX * 60 * tile.d + fx;
      const y = -curY * 40 * tile.d + fy - sp * window.innerHeight * (.25 + tile.d * .7);
      tile.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }
  }
  requestAnimationFrame(floatFrame);
}

function showFloat() {          // called by the ribbon (5) when it has passed
  reel.classList.add("is-floating");
  if (!reduceMotion) { floatOn = true; requestAnimationFrame(floatFrame); }
}
new IntersectionObserver(([en]) => {
  if (!reel.classList.contains("is-floating") || reduceMotion) return;
  floatOn = en.isIntersecting;
}).observe(reel);

let lastMobile = window.innerWidth < 700;
window.addEventListener("resize", () => {
  const m = window.innerWidth < 700;
  if (m !== lastMobile) { lastMobile = m; buildFloat(); }
});

/* ---------------------------------------------------------
   5c. FULL-WIDTH TEXT
   Every element with data-fit is scaled so it fills the
   width of its section exactly (Contact section).
   --------------------------------------------------------- */
function fitText() {
  document.querySelectorAll("[data-fit]").forEach(el => {
    const box = el.parentElement.closest("section") || el.parentElement;
    const cs = getComputedStyle(box);
    const target = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    el.style.fontSize = "100px";
    el.style.fontSize = (100 * target / el.scrollWidth).toFixed(2) + "px";
  });
}
fitText();
document.fonts && document.fonts.ready.then(fitText);
window.addEventListener("resize", fitText);

/* ---------------------------------------------------------
   5d. BRANDS SLIDER
   The logo list is doubled so the loop is seamless. A logo
   file that can't be found shows the brand name instead.
   --------------------------------------------------------- */
const brandTrack = document.getElementById("brandTrack");
if (brandTrack) {
  brandTrack.querySelectorAll(".brand img").forEach(img => {
    const fail = () => img.closest(".brand").classList.add("no-logo");
    img.addEventListener("error", fail);
    if (img.complete && !img.naturalWidth) fail();
  });
  // copy the logos until the row is at least twice the screen wide
  const originals = [...brandTrack.children];
  const fill = () => {
    brandTrack.querySelectorAll("[data-clone]").forEach(c => c.remove());
    let copies = Math.max(1, Math.ceil((window.innerWidth * 2) / Math.max(1, brandTrack.scrollWidth)));
    for (let k = 0; k < copies * 2 - 1; k++) {
      originals.forEach(li => {
        const c = li.cloneNode(true);
        c.dataset.clone = "";
        c.setAttribute("aria-hidden", "true");
        c.querySelector("img").addEventListener("error", () => c.classList.add("no-logo"));
        brandTrack.appendChild(c);
      });
    }
    // half of the track = one full set, so -50% loops perfectly
    brandTrack.style.setProperty("--dur", (brandTrack.scrollWidth / 2 / 60).toFixed(1) + "s");
  };
  if (!reduceMotion) {
    fill();
    let lastW = window.innerWidth;
    window.addEventListener("resize", () => {
      if (Math.abs(window.innerWidth - lastW) > 80) { lastW = window.innerWidth; fill(); }
    });
  }
}

/* ---------------------------------------------------------
   6. GO
   --------------------------------------------------------- */
renderWorks();
