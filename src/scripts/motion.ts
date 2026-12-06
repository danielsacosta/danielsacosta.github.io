const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Header background once the page scrolls.
const header = document.querySelector<HTMLElement>("[data-header]");
const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Reveal-on-scroll for text, rules, diagrams, the pipeline and the gantt.
const targets = document.querySelectorAll<HTMLElement>(
  "[data-reveal], [data-diagram], [data-pipeline], [data-gantt]",
);

const startPacket = (el: HTMLElement) => {
  if (reduced) return;
  const motion = el.querySelector<SVGAnimateMotionElement>("animateMotion");
  const delay = parseInt(getComputedStyle(el).getPropertyValue("--core-delay"), 10) || 0;
  window.setTimeout(() => {
    el.classList.add("is-live");
    motion?.beginElement();
  }, delay + 500);
};

if (!("IntersectionObserver" in window)) {
  targets.forEach((el) => el.classList.add("is-in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add("is-in");
        if (el.hasAttribute("data-diagram")) startPacket(el);
        io.unobserve(el);
      }
    },
    { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
  );
  targets.forEach((el) => io.observe(el));
}

// Copy email.
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
  const label = btn.querySelector("[data-copy-label]");
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? "");
      if (label) label.textContent = "Copied";
      btn.classList.add("is-done");
    } catch {
      window.location.href = `mailto:${btn.dataset.copy}`;
      return;
    }
    window.setTimeout(() => {
      if (label) label.textContent = "Copy email";
      btn.classList.remove("is-done");
    }, 2000);
  });
});
