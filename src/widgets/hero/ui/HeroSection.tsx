"use client";

import { runtimeNodes } from "@/src/entities/runtime-node";
import { useRuntimeNodeSelection } from "@/src/features/runtime-node-selection";
import { siteConfig } from "@/src/shared/config";

export function HeroSection() {
  const { activeRuntimeNode, activeRuntimeNodeId, setActiveRuntimeNodeId } =
    useRuntimeNodeSelection();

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

      <div className="hero-visual" aria-label="Interactive delivery system overview">
        <div className="panel-label">
          <span>System / 00</span>
          <span>Human operated</span>
        </div>
        <div className="system-intro">
          <span className="system-intro-mark">[ / ]</span>
          <div>
            <p>THE DELIVERY LOOP</p>
            <strong>Intent → runtime → signal</strong>
          </div>
        </div>
        <div className="runtime-list">
          {runtimeNodes.map((node) => (
            <button
              className={`runtime-row tone-${node.tone} ${activeRuntimeNodeId === node.id ? "is-active" : ""}`}
              type="button"
              key={node.id}
              onClick={() => setActiveRuntimeNodeId(node.id)}
              aria-label={`Inspect ${node.label} stage`}
              aria-pressed={activeRuntimeNodeId === node.id}
            >
              <span className="runtime-number">{node.step.slice(0, 2)}</span>
              <span className="runtime-name">{node.label}</span>
              <span className="runtime-status">{node.status}</span>
              <span className="runtime-arrow">↗</span>
            </button>
          ))}
        </div>
        <div className="system-readout" aria-live="polite">
          <span>Selected stage</span>
          <strong>{activeRuntimeNode.label}</strong>
          <p>{activeRuntimeNode.description}</p>
        </div>
      </div>
    </section>
  );
}
