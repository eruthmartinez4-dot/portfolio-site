(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Hero: two pieces woven over-under ----------
  const loom = document.getElementById("loom");
  if (loom) {
    const warpImg = loom.dataset.warp;   // vertical strips
    const weftImg = loom.dataset.weft;   // horizontal strips
    const cols = 11, gap = 0.9;          // gap in % of width
    let built = false;

    function build() {
      const W = loom.clientWidth, H = loom.clientHeight;
      if (!W || !H) return;
      loom.replaceChildren();
      const cw = 100 / cols;
      const rows = Math.max(4, Math.round(cols * H / W));
      const rh = 100 / rows;
      const size = `${W}px ${H}px`;
      const add = (img, x, y, w, h, extra = "") => {
        const d = document.createElement("div");
        d.className = "cell " + extra;
        d.style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%;` +
          `background-image:url("${img}");background-size:${size};` +
          `background-position:${-x / 100 * W}px ${-y / 100 * H}px`;
        loom.appendChild(d);
        return d;
      };
      const strips = [];
      for (let j = 0; j < rows; j++) add(weftImg, 0, j * rh + gap / 2, 100, rh - gap, "under");
      for (let i = 0; i < cols; i++) strips.push(add(warpImg, i * cw + gap / 2, 0, cw - gap, 100));
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        if ((i + j) % 2 === 1) add(weftImg, i * cw + gap / 2 - .1, j * rh + gap / 2, cw - gap + .2, rh - gap);
      }
      if (!built && !reduceMotion) {
        strips.forEach((s, i) => s.animate(
          [{ transform: "translateY(-6%)", opacity: 0 }, { transform: "none", opacity: 1 }],
          { duration: 700, delay: 120 + i * 70, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }
        ));
      }
      built = true;
    }
    new ResizeObserver(build).observe(loom);
  }

  // ---------- Gallery ----------
  const gallery = document.getElementById("gallery");
  const works = window.WORKS || [];
  if (gallery) {
    gallery.innerHTML = works.map((w, i) => `
      <figure class="piece" data-kind="${w.kind}">
        <button type="button" data-index="${i}" aria-label="View larger: ${w.title}">
          <img src="images/work/${w.file}-sm.jpg" width="${w.w}" height="${w.h}" loading="lazy"
               alt="${w.title}, ${w.detail.toLowerCase()}">
        </button>
        <figcaption>${w.title}<em>${w.detail}</em></figcaption>
      </figure>`).join("");

    document.querySelectorAll(".filters button").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filters button").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
        const f = btn.dataset.filter;
        gallery.querySelectorAll(".piece").forEach(p => { p.hidden = f !== "all" && p.dataset.kind !== f; });
      });
    });

    const box = document.getElementById("lightbox");
    const img = box.querySelector("img"), cap = box.querySelector("p");
    let current = 0;
    const visible = () => [...gallery.querySelectorAll(".piece:not([hidden]) button")].map(b => Number(b.dataset.index));
    const show = i => {
      current = i;
      const w = works[i];
      img.src = `images/work/${w.file}.jpg`;
      img.alt = `${w.title}, ${w.detail.toLowerCase()}`;
      cap.innerHTML = `${w.title}<em>${w.detail}</em>`;
    };
    const step = d => { const v = visible(); const k = v.indexOf(current); show(v[(k + d + v.length) % v.length]); };
    gallery.addEventListener("click", e => {
      const b = e.target.closest("button[data-index]");
      if (!b) return;
      show(Number(b.dataset.index));
      box.showModal();
    });
    box.querySelector("[data-close]").addEventListener("click", () => box.close());
    box.querySelector("[data-prev]").addEventListener("click", () => step(-1));
    box.querySelector("[data-next]").addEventListener("click", () => step(1));
    box.addEventListener("click", e => { if (e.target === box) box.close(); });
    box.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
