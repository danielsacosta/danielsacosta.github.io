export function StatementSection() {
  return (
    <section className="section-wrap statement-section" id="about">
      <div className="section-kicker"><span>02</span> / THE SIGNAL</div>
      <div className="statement-grid">
        <h2 className="statement-title">
          Infrastructure is not background. <em>It is the product.</em>
        </h2>
        <div className="statement-copy">
          <p>
            The best systems disappear into the experience they enable. My work
            lives in that layer: the workflows, guardrails and feedback loops
            that help teams ship with confidence.
          </p>
          <p className="statement-aside">
            <span className="aside-mark">↳</span> Currently exploring the
            intersection of cloud architecture, developer experience and
            security-minded operations.
          </p>
        </div>
      </div>
      <div className="principles-row">
        <div><span>01</span><strong>Boundaries</strong><small>Every service knows its job.</small></div>
        <div><span>02</span><strong>Feedback</strong><small>Every runtime tells the truth.</small></div>
        <div><span>03</span><strong>Restraint</strong><small>Complexity should earn its place.</small></div>
      </div>
    </section>
  );
}
