"use client";

import { architectureNodes } from "@/src/entities/architecture-node";
import { useArchitectureHover } from "@/src/features/architecture-hover";

const mapLines = ["one", "two", "three"] as const;

export function OperatingModel() {
  const { hoveredIndex, setHoveredIndex } = useArchitectureHover();

  return (
    <section className="section-wrap approach-section" id="approach">
      <div className="section-heading-row">
        <div>
          <div className="section-kicker"><span>04</span> / OPERATING MODEL</div>
          <h2 className="section-title">From intent<br /><em>to signal.</em></h2>
        </div>
        <p className="section-heading-note">A delivery loop that keeps architecture<br />close to the people using it.</p>
      </div>

      <div className={`architecture-map ${hoveredIndex !== null ? "is-hovering" : ""}`}>
        {mapLines.map((line, lineIndex) => (
          <div
            className={`map-line map-line-${line} ${
              hoveredIndex !== null &&
              (hoveredIndex === lineIndex || hoveredIndex === lineIndex + 1)
                ? "is-active"
                : ""
            }`}
            key={line}
          >
            <i className="map-packet" />
          </div>
        ))}
        {architectureNodes.map((node, index) => (
          <div
            className={`architecture-node node-${index + 1} node-${node.tone} ${hoveredIndex === index ? "is-hovered" : ""}`}
            key={node.label}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="node-ring"><span>{String(index + 1).padStart(2, "0")}</span></div>
            <strong>{node.label}</strong>
            <small>{node.sublabel}</small>
          </div>
        ))}
        <div className="map-caption"><span>the loop</span> observe → learn → simplify → ship again</div>
      </div>

      <div className="capability-grid">
        <div className="capability-card"><span>01</span><h3>Cloud architecture</h3><p>AWS systems shaped for clarity, isolation and controlled cost.</p><span className="capability-arrow">↗</span></div>
        <div className="capability-card"><span>02</span><h3>Delivery systems</h3><p>CI/CD, IaC and release flows that make the safe path the easy path.</p><span className="capability-arrow">↗</span></div>
        <div className="capability-card"><span>03</span><h3>Runtime signals</h3><p>Metrics, logs and health checks that turn hidden state into useful decisions.</p><span className="capability-arrow">↗</span></div>
        <div className="capability-card"><span>04</span><h3>Security posture</h3><p>Threat-aware operations, from the pipeline to the edge of the system.</p><span className="capability-arrow">↗</span></div>
      </div>
    </section>
  );
}
