"use client";

import { animate, stagger, type JSAnimation } from "animejs";
import { useEffect } from "react";

const REVEAL_SELECTOR =
  ".statement-section, .experience-section, .work-section, .approach-section, .closing-section, .site-footer";

const REVEAL_CHILD_SELECTOR =
  ".section-kicker, .section-title, .section-heading-note, .statement-grid > *, .principles-row > div, .experience-entry, .project-card, .project-inspector, .capability-card, .closing-content > *, .site-footer > *";

export function useScrollReveal() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR),
    );

    if (
      sections.length === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const animations: JSAnimation[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const section = entry.target as HTMLElement;
          if (section.dataset.scrollRevealed === "true") return;

          section.dataset.scrollRevealed = "true";
          section.classList.add("is-revealed");

          animations.push(
            animate(section, {
              opacity: [0, 1],
              translateY: ["2.6rem", "0rem"],
              filter: ["blur(10px)", "blur(0px)"],
              duration: 900,
              ease: "out(4)",
            }),
          );

          const children = Array.from(
            section.querySelectorAll<HTMLElement>(REVEAL_CHILD_SELECTOR),
          );

          if (children.length > 0) {
            animations.push(
              animate(children, {
                opacity: [0, 1],
                translateY: ["1.35rem", "0rem"],
                filter: ["blur(6px)", "blur(0px)"],
                delay: stagger(70, { start: 120 }),
                duration: 700,
                ease: "out(4)",
              }),
            );
          }

          observer.unobserve(section);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -10% 0px" },
    );

    sections.forEach((section) => {
      section.dataset.scrollReveal = "true";
      observer.observe(section);
    });

    document.body.classList.add("scroll-reveal-ready");

    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      document.body.classList.remove("scroll-reveal-ready");
      sections.forEach((section) => {
        delete section.dataset.scrollReveal;
        delete section.dataset.scrollRevealed;
        section.classList.remove("is-revealed");
      });
    };
  }, []);
}
