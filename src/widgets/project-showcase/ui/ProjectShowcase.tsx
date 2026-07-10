"use client";

import { projectFilters } from "@/src/entities/project";
import { useProjectExplorer } from "@/src/features/project-explorer";

export function ProjectShowcase() {
  const {
    activeFilter,
    activeProject,
    activeProjectName,
    setActiveFilter,
    setActiveProjectName,
    visibleProjects,
  } = useProjectExplorer();

  return (
    <section className="section-wrap work-section" id="work">
      <div className="section-heading-row">
        <div>
          <div className="section-kicker"><span>03</span> / SELECTED SYSTEMS</div>
          <h2 className="section-title">Proof of work<span className="lime-dot">.</span></h2>
        </div>
        <p className="section-heading-note">A field guide to the systems I build,<br />operate and keep learning from.</p>
      </div>

      <div className="filter-row" role="group" aria-label="Filter projects">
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
        <span className="filter-count">{String(visibleProjects.length).padStart(2, "0")} / 07</span>
      </div>

      <div className="project-layout">
        <div className="project-list">
          {visibleProjects.map((project, index) => (
            <article
              className={`project-card ${activeProjectName === project.name ? "is-selected" : ""}`}
              data-accent={project.accent}
              key={project.name}
              style={{ "--card-delay": `${index * 55}ms` } as React.CSSProperties}
            >
              <button
                className="project-card-trigger"
                type="button"
                onClick={() => setActiveProjectName(project.name)}
                aria-label={`Inspect ${project.name}`}
              >
                <span className="project-index">{project.signal}</span>
                <span className="project-main">
                  <span className="project-type">{project.type}</span>
                  <strong>{project.name}</strong>
                  <span className="project-short">{project.short}</span>
                </span>
                <span className="project-arrow">↗</span>
              </button>
              <div className="project-tags">
                {project.stack.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <a className="project-github" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} on GitHub`}>View on GitHub ↗</a>
            </article>
          ))}
        </div>

        <aside className={`project-inspector accent-${activeProject.accent}`} aria-live="polite">
          <div className="inspector-topline"><span>selected / {activeProject.signal}</span><span className="inspector-pulse"><i /> live read</span></div>
          <div className="inspector-title-row">
            <div>
              <span className="inspector-type">{activeProject.type}</span>
              <h3>{activeProject.name}</h3>
            </div>
            <a href={activeProject.url} target="_blank" rel="noreferrer" aria-label={`Open ${activeProject.name} repository`}>↗</a>
          </div>
          <p className="inspector-description">{activeProject.description}</p>
          <div className="inspector-architecture">
            <span>signal path</span>
            <strong>{activeProject.architecture}</strong>
          </div>
          <p className="inspector-detail">{activeProject.detail}</p>
          <div className="inspector-footer">
            <span>stack</span>
            <div>{activeProject.stack.map((item) => <b key={item}>{item}</b>)}</div>
          </div>
        </aside>
      </div>
    </section>
  );
}
