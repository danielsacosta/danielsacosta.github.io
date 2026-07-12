"use client";

import { useState } from "react";
import { siteConfig } from "@/src/shared/config";

type MailProvider = "gmail" | "outlook" | "mail";

const DEFAULT_SUBJECT = "Let's work together";
const DEFAULT_MESSAGE = `Hi Daniel,

I came across your portfolio and would like to connect.

Best,`;

export function ContactSection() {
  const [error, setError] = useState("");

  function handleCompose(provider: MailProvider) {
    const mailParams = new URLSearchParams({
      subject: DEFAULT_SUBJECT,
      body: DEFAULT_MESSAGE,
    });

    const composeUrl = provider === "gmail"
      ? `https://mail.google.com/mail/?${new URLSearchParams({
        view: "cm",
        fs: "1",
        to: siteConfig.email,
        su: DEFAULT_SUBJECT,
        body: DEFAULT_MESSAGE,
      }).toString()}`
      : provider === "outlook"
        ? `https://outlook.live.com/mail/0/deeplink/compose?${new URLSearchParams({
          to: siteConfig.email,
          subject: DEFAULT_SUBJECT,
          body: DEFAULT_MESSAGE,
        }).toString()}`
        : `mailto:${siteConfig.email}?${mailParams.toString()}`;

    const composeWindow = window.open(composeUrl, "_blank", "noopener,noreferrer");
    if (!composeWindow) {
      setError("Allow pop-ups to open your mail client in a new tab.");
    }
  }

  return (
    <section className="section-wrap closing-section" id="contact">
      <div className="closing-content">
        <div className="section-kicker"><span>04</span> / OPEN CHANNEL</div>
        <h2>Have a hard problem?<br /><em>Let’s make it legible.</em></h2>
        <p>For platform work, delivery problems and systems worth making more resilient.</p>
      </div>

      <div className="contact-form-panel">
        <div className="contact-form-header">
          <span>MESSAGE / 01</span>
          <span>DIRECT COMPOSE</span>
        </div>
        <div className="contact-compose">
          <div className="contact-compose-recipient">
            <span>TO</span>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </div>

          <div className="contact-compose-actions" role="group" aria-label="Choose an email client">
            <button className="contact-client-button is-gmail" type="button" onClick={() => handleCompose("gmail")}>
              <span><strong>Gmail</strong><small>OPEN NEW TAB</small></span>
              <span aria-hidden="true">↗</span>
            </button>
            <button className="contact-client-button is-outlook" type="button" onClick={() => handleCompose("outlook")}>
              <span><strong>Outlook</strong><small>OPEN NEW TAB</small></span>
              <span aria-hidden="true">↗</span>
            </button>
            <button className="contact-client-button is-mail" type="button" onClick={() => handleCompose("mail")}>
              <span><strong>Mail app</strong><small>OPEN NEW TAB</small></span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          <p className={`contact-form-status ${error ? "is-error" : ""}`} role="status" aria-live="polite">
            {error}
          </p>
        </div>
      </div>

      <div className="closing-meta"><span>{siteConfig.name}</span><span>DevOps / Platform Engineering</span><span>© {new Date().getFullYear()}</span></div>
    </section>
  );
}
