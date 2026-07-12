"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/src/shared/config";

type FormStatus = "idle" | "sending" | "success" | "error";

export function ContactSection() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const body = new URLSearchParams();
    form.forEach((value, key) => {
      if (typeof value === "string") {
        body.append(key, value);
      }
    });

    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    }).catch(() => null);

    if (response?.ok) {
      formElement.reset();
      setStatus("success");
      return;
    }

    setStatus("error");
  }

  const statusMessage = {
    idle: "",
    sending: "Sending message...",
    success: "Message sent. I’ll get back to you soon.",
    error: "Could not send it right now. Use the direct email below.",
  }[status];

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
          <span>PRIVATE CHANNEL</span>
        </div>
        <form
          className="contact-form"
          name="contact"
          method="POST"
          data-netlify="true"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="form-name" value="contact" />
          <label className="form-field">
            <span>Your name</span>
            <input name="name" type="text" autoComplete="name" placeholder="Jane Doe" required maxLength={80} />
          </label>
          <label className="form-field">
            <span>Your email</span>
            <input name="email" type="email" autoComplete="email" placeholder="jane@company.com" required maxLength={160} />
          </label>
          <label className="form-field">
            <span>Message</span>
            <textarea name="message" placeholder="Tell me what you are working on..." required maxLength={4000} rows={5} />
          </label>
          <label className="form-honeypot" aria-hidden="true">
            <span>Company</span>
            <input name="company" tabIndex={-1} autoComplete="off" />
          </label>
          <button className="button button-primary contact-submit" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send message"}
            <span>↗</span>
          </button>
          <p className={`contact-form-status is-${status}`} role="status" aria-live="polite">
            {statusMessage}
          </p>
          <p className="contact-form-direct">
            Or email directly: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
        </form>
      </div>

      <div className="closing-meta"><span>{siteConfig.name}</span><span>DevOps / Platform Engineering</span><span>© {new Date().getFullYear()}</span></div>
    </section>
  );
}
