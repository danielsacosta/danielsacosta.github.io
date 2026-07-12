import { contactMailto, siteConfig } from "@/src/shared/config";

export function ContactSection() {
  return (
    <section className="section-wrap closing-section" id="contact">
      <div className="closing-content">
        <div className="section-kicker"><span>04</span> / OPEN CHANNEL</div>
        <h2>Have a hard problem?<br /><em>Let’s make it legible.</em></h2>
        <p>For platform work, delivery problems and systems worth making more resilient.</p>
        <a className="button button-primary button-large" href={contactMailto} aria-label="Send an email to Daniel Santiago">Start a conversation <span>↗</span></a>
        <a className="contact-email" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <a className="contact-github" href={siteConfig.githubUrl} target="_blank" rel="noreferrer">or inspect the work on GitHub <span>↗</span></a>
      </div>
      <div className="closing-meta"><span>{siteConfig.name}</span><span>DevOps / Platform Engineering</span><span>© {new Date().getFullYear()}</span></div>
    </section>
  );
}
