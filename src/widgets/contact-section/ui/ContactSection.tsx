import { contactMailto, siteConfig } from "@/src/shared/config";

export function ContactSection() {
  return (
    <section className="section-wrap closing-section" id="contact">
      <div className="closing-orbit" aria-hidden="true"><span /><span /><span /></div>
      <div className="closing-content">
        <div className="section-kicker"><span>06</span> / OPEN CHANNEL</div>
        <h2>Let’s build the<br /><em>calm side</em> of complexity.</h2>
        <p>If you are working on a platform, a delivery problem or a system worth making more legible, I would like to hear about it.</p>
        <a className="button button-primary button-large" href={contactMailto} aria-label="Send an email to Daniel Santiago">Send an email <span>↗</span></a>
        <a className="contact-email" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <a className="contact-github" href={siteConfig.githubUrl} target="_blank" rel="noreferrer">or inspect the work on GitHub <span>↗</span></a>
      </div>
      <div className="closing-meta"><span>{siteConfig.name}</span><span>DevOps / Platform Engineering</span><span>© {new Date().getFullYear()}</span></div>
    </section>
  );
}
