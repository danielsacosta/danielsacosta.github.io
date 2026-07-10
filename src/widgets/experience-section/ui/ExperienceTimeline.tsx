import { experiences } from "@/src/entities/experience";

export function ExperienceTimeline() {
  return (
    <>
      <aside className="experience-rail">
        <span className="experience-rail-label">WORK HISTORY / 2022—NOW</span>
        <ol className="experience-timeline" aria-label="Career timeline">
          {experiences.map((experience) => (
            <li
              className="experience-timeline-item"
              key={experience.company}
            >
              <span className={`experience-timeline-dot mark-${experience.markTone}`} />
              <span className="experience-timeline-copy">
                <strong>{experience.timelineLabel}</strong>
                <small>{experience.role}</small>
              </span>
            </li>
          ))}
        </ol>
        <p>A record of the environments where I have built, shipped and operated software.</p>
        <span className="experience-rail-count">04 roles / Colombia + remote</span>
      </aside>

      <div className="experience-list">
        {experiences.map((experience, index) => (
          <article
            className={`experience-entry ${experience.current ? "is-current" : ""}`}
            key={`${experience.company}-${experience.role}`}
          >
            <div className={`experience-mark mark-${experience.markTone}`} aria-hidden="true">{experience.mark}</div>
            <div className="experience-copy">
              <div className="experience-role-row">
                <h3>{experience.role}</h3>
                <span className="experience-index">0{index + 1}</span>
              </div>
              <p className="experience-company">
                {experience.company}
                {experience.employmentType && <span> · {experience.employmentType}</span>}
              </p>
              <div className="experience-meta">
                <span>{experience.period}</span>
                {experience.location && <><i>·</i><span>{experience.location}</span></>}
              </div>
            </div>
            <span className="experience-arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </>
  );
}
