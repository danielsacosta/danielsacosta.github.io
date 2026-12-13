const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

// Header background after leaving the top.
const header = document.querySelector<HTMLElement>("[data-header]");

// Scroll-linked scenes.
const hero = document.querySelector<HTMLElement>("[data-hero]");
const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
const words = Array.from(document.querySelectorAll<HTMLElement>(".words span"));
const projects = Array.from(document.querySelectorAll<HTMLElement>('[data-scene="project"]'));

function progress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const travel = r.height - window.innerHeight;
  return travel > 0 ? clamp(-r.top / travel) : r.top < 0 ? 1 : 0;
}

let ticking = false;
function update() {
  ticking = false;
  const y = window.scrollY;
  header?.classList.toggle("is-scrolled", y > 8);
  if (reduced) return;

  if (hero) hero.style.setProperty("--hp", clamp(y / window.innerHeight).toFixed(4));

  for (const scene of scenes) {
    const p = progress(scene);
    scene.style.setProperty("--p", p.toFixed(4));

    if (scene.dataset.scene === "statement") {
      // Words light up across the middle 70% of the pinned range.
      const lit = clamp((p - 0.1) / 0.7) * words.length;
      words.forEach((w, i) => w.classList.toggle("on", i < lit));
    }
  }
  for (const project of projects) project.style.setProperty("--pe", progress(project) > 0.6 ? "auto" : "none");
}

function onScroll() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(update);
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
update();

// Fade-in elements as they enter.
const revealables = document.querySelectorAll<HTMLElement>("[data-reveal]");
if (reduced || !("IntersectionObserver" in window)) {
  revealables.forEach((el) => el.classList.add("is-in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    },
    { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
  );
  revealables.forEach((el) => io.observe(el));
}

// Copy email.
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
  const label = btn.querySelector("[data-copy-label]");
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? "");
    } catch {
      window.location.href = `mailto:${btn.dataset.copy}`;
      return;
    }
    if (label) label.textContent = "Copied";
    btn.classList.add("is-done");
    window.setTimeout(() => {
      if (label) label.textContent = "Copy email";
      btn.classList.remove("is-done");
    }, 2000);
  });
});
