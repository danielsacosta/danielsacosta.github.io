"use client";

import { useSiteNavigation } from "@/src/features/site-navigation";

export function SiteHeader() {
  const { closeMenu, menuOpen, toggleMenu } = useSiteNavigation();

  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Daniel Santiago home">
        <span className="brand-mark">DS</span>
        <span className="brand-name">Daniel Santiago</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={toggleMenu}
      >
        <span />
        <span />
      </button>

      <nav
        id="site-navigation"
        className={`site-nav ${menuOpen ? "is-open" : ""}`}
        aria-label="Primary navigation"
      >
        <a href="#work" onClick={closeMenu}>
          Work
        </a>
        <a href="#approach" onClick={closeMenu}>
          Approach
        </a>
        <a href="#about" onClick={closeMenu}>
          About
        </a>
        <a href="#experience" onClick={closeMenu}>
          Experience
        </a>
        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>
      </nav>

      <a className="availability" href="#contact">
        <span className="status-dot" />
        <span>Open to good problems</span>
        <span className="availability-arrow">↗</span>
      </a>
    </header>
  );
}
