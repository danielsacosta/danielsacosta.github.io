"use client";

import { siteConfig } from "@/src/shared/config";
import { runtimeNodes } from "@/src/entities/runtime-node";
import { useBogotaClock } from "@/src/features/live-clock";
import { useRuntimeNodeSelection } from "@/src/features/runtime-node-selection";
import { useTopologyAnimation } from "@/src/features/topology-animation";

export function HeroSection() {
  const clock = useBogotaClock();
  const { activeRuntimeNode, activeRuntimeNodeId, setActiveRuntimeNodeId } = useRuntimeNodeSelection();
  const {
    handleHoverEnd,
    handleHoverStart,
    handlePointerLeave,
    handlePointerMove,
    isPlaying,
    systemLensRef,
  } = useTopologyAnimation();

  return (
    <section className="hero section-wrap" id="top">
      <div className="hero-copy">
        <div className="eyebrow reveal-in">
          <span className="eyebrow-line" />
          <span>DevOps / Platform Engineering</span>
        </div>

        <h1 className="hero-title reveal-in delay-1">
          Make complex
          <span className="outline-word"> feel calm.</span>
        </h1>

        <p className="hero-intro reveal-in delay-2">
          I design the path from commit to resilient runtime — making delivery
          faster, systems clearer and failure less surprising.
        </p>

        <div className="hero-actions reveal-in delay-3">
          <a className="button button-primary" href="#work">
            Explore the systems <span>↓</span>
          </a>
          <a
            className="button button-ghost"
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub profile <span>↗</span>
          </a>
        </div>

        <div className="hero-footnote hero-footnote-spacer" aria-hidden="true" />

      </div>

      <div className="hero-visual topology-visual reveal-in delay-2" aria-label="Interactive delivery topology visualization">
        <div className="visual-grid" />
        <div className="system-visual-header">
          <span><i className="system-live-dot" /> delivery topology</span>
          <span className="system-header-meta">
            <span className="system-status" aria-live="polite">
              <i className={isPlaying ? "pause-icon" : "play-icon"} />
              {isPlaying ? "live" : "paused"}
            </span>
            <span>trace / 07</span>
          </span>
        </div>

        <div
          className="system-stage"
          ref={systemLensRef}
          style={{ "--shift-x": "0px", "--shift-y": "0px" }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onMouseEnter={handleHoverStart}
          onMouseLeave={handleHoverEnd}
        >
          <span className="system-axis system-axis-x" />
          <span className="system-axis system-axis-y" />
          <span className="system-orbit system-orbit-wide"><i /></span>
          <span className="system-orbit system-orbit-tall"><i /></span>
          <span className="system-orbit system-orbit-detail"><i /></span>
          <span className="system-packet-track"><i className="system-packet-rotator"><i className="system-packet" /></i></span>

          <div className="system-core">
            <span className="system-core-glow" />
            <span className="system-core-label">control plane</span>
          </div>

          {runtimeNodes.map((node) => (
            <button
              className={`system-node node-${node.id} node-${node.tone} ${activeRuntimeNodeId === node.id ? "is-active" : ""}`}
              type="button"
              key={node.id}
              onClick={() => setActiveRuntimeNodeId(node.id)}
              aria-label={`Inspect ${node.label} stage`}
              aria-pressed={activeRuntimeNodeId === node.id}
            >
              <span className="system-node-pin"><b>{node.icon}</b></span>
              <span className="system-node-copy">
                <small>{node.step}</small>
                <strong>{node.label}</strong>
                <span>{node.status}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="mini-console" aria-live="polite">
          <div className="console-head">
            <span className="console-lights"><i /><i /><i /></span>
            <span>trace / live</span>
            <span className="console-time">{clock || "--:--:--"}</span>
          </div>
          <div className="console-line muted">$ trace --focus {activeRuntimeNode.id}</div>
          <div className="console-line output">{activeRuntimeNode.step}</div>
          <div className="console-line muted">$ status --runtime</div>
          <div className="console-line output"><span className="check">✓</span> {activeRuntimeNode.status}</div>
        </div>
      </div>
    </section>
  );
}
