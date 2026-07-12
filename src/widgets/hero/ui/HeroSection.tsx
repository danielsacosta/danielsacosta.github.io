import { siteConfig } from "@/src/shared/config";

const toolset = [
  { label: "Build", items: ["TypeScript", "React", "Python", "Go"] },
  { label: "Ship", items: ["AWS", "CI/CD", "Docker", "Terraform"] },
  { label: "Operate", items: ["Kubernetes", "Kafka", "Postgres", "Observability"] },
] as const;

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

      <aside className="hero-toolset" aria-label="Core tools and technologies">
        <div className="toolset-header">
          <span className="section-kicker"><span>TOOLS</span> / HIGH-SIGNAL STACK</span>
          <span className="toolset-count">03 GROUPS</span>
        </div>
        <p className="toolset-intro">The tools I use to move from idea to stable runtime.</p>
        <div className="toolset-groups">
          {toolset.map((group) => (
            <div className="toolset-group" key={group.label}>
              <span className="toolset-group-label">{group.label}</span>
              <div className="toolset-items">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}
