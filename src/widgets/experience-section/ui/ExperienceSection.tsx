import { ExperienceTimeline } from "./ExperienceTimeline";

export function ExperienceSection() {
  return (
    <section className="section-wrap experience-section" id="experience">
      <div className="section-heading-row">
        <div>
          <div className="section-kicker"><span>05</span> / EXPERIENCE</div>
          <h2 className="section-title">Work that<br /><em>ships.</em></h2>
        </div>
        <p className="section-heading-note">Four roles. One direction:<br />from product delivery to platform operations.</p>
      </div>

      <div className="experience-grid">
        <ExperienceTimeline />
      </div>
    </section>
  );
}
