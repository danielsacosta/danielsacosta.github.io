"use client";

import { projectFilters } from "@/src/entities/project";
import { useProjectExplorer } from "@/src/features/project-explorer";

export function ProjectShowcase() {
  const { activeFilter, setActiveFilter, visibleProjects } = useProjectExplorer();

  return (
    <section className="section-wrap work-section" id="work">
      <div className="section-heading-row">
        <div>
          <div className="section-kicker"><span>03</span> / SELECTED WORK</div>
          <h2 className="section-title">Proof of work<span className="lime-dot">.</span></h2>
        </div>
        <p className="section-heading-note">Five systems that show<br />how I think and ship.</p>
      </div>

      <div className="filter-row" role="group" aria-label="Filter projects">
        <div className="filter-options">
          {projectFilters.map((filter) => (
            <button
              className={`filter-button ${activeFilter === filter.value ? "is-active" : ""}`}
              type="button"
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <span className="filter-count">{String(visibleProjects.length).padStart(2, "0")} / 05</span>
      </div>

      <div className="project-grid">
        {visibleProjects.map((project) => (
          <article className="project-card" data-accent={project.accent} key={project.name}>
            <div className="project-card-top">
              <span className="project-index">{project.signal}</span>
              <span className="project-type">{project.type}</span>
              <a className="project-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} repository`}>
                Repository ↗
              </a>
            </div>
            <h3>{project.name}</h3>
            <p className="project-short">{project.short}</p>
            <p className="project-description">{project.description}</p>
            <div className="project-path">
              <span>PATH</span>
              <strong>{project.architecture}</strong>
            </div>
            <div className="project-tags" aria-label={`${project.name} stack`}>
              {project.stack.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
