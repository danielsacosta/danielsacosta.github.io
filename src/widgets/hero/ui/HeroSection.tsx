import { siteConfig } from "@/src/shared/config";

export function HeroSection() {
  return (
    <section className="hero section-wrap" id="top">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="eyebrow-index">01</span>
          <span>Portfolio / 2026</span>
        </div>

        <h1 className="hero-title">
          Daniel<br />
          <span className="outline-word">Santiago</span>
        </h1>

        <p className="hero-intro">
          DevOps and platform engineer building delivery systems that make
          complex software easier to ship, observe and trust.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            See selected work <span>↓</span>
          </a>
          <a
            className="button button-ghost"
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open GitHub <span>↗</span>
          </a>
        </div>

        <div className="hero-meta">
          <span>Based in Colombia</span>
          <span>Available for meaningful problems</span>
        </div>
      </div>
    </section>
  );
}
