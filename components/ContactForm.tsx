"use client";

import { useState, type FormEvent } from "react";

type SubmitState = "idle" | "sending" | "sent" | "error" | "fallback";

const CONTACT_EMAIL = "williamsmillionaire9@gmail.com";

function createEmailDraft(values: FormData) {
  const value = (key: string) => String(values.get(key) || "").trim();
  const subject = `CodeByWilliams enquiry: ${value("enquiry").replace(/[\r\n]+/g, " ")}`;
  const body = [
    `Name: ${value("name")}`,
    `Email: ${value("email")}`,
    `Enquiry: ${value("enquiry")}`,
    "",
    value("details"),
  ].join("\r\n").replace(/\r?\n/g, "\r\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm({ deliveryConfigured }: { deliveryConfigured: boolean }) {
  const [status, setStatus] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");
  const [directDeliveryAvailable, setDirectDeliveryAvailable] = useState(deliveryConfigured);
  const [emailDraft, setEmailDraft] = useState("");
  const [startedAt] = useState(() => Date.now());

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const values = new FormData(form);
    setEmailDraft("");
    if (!directDeliveryAvailable) {
      prepareEmail(values);
      return;
    }
    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(values.get("name") || ""),
          email: String(values.get("email") || ""),
          enquiry: String(values.get("enquiry") || ""),
          details: String(values.get("details") || ""),
          website: String(values.get("website") || ""),
          startedAt,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.status === 503 && result.code === "CONTACT_NOT_CONFIGURED") {
        setDirectDeliveryAvailable(false);
        prepareEmail(values);
        return;
      }
      if (!response.ok || result.ok !== true) {
        throw new Error(result.error || "Your message could not be sent. Please try again.");
      }
      form.reset();
      setStatus("sent");
      setMessage("Message received. Thank you — your enquiry has been sent.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  function prepareEmail(values: FormData) {
    setEmailDraft(createEmailDraft(values));
    setStatus("fallback");
    setMessage("Your email draft is ready. Open it in your email app, review it and press Send. Your enquiry has not been sent yet.");
  }

  function clearEmailDraft() {
    if (emailDraft) {
      setEmailDraft("");
      setStatus("idle");
      setMessage("");
    }
  }

  return (
    <form className="contact-panel" onSubmit={handleSubmit} onChange={clearEmailDraft} aria-label="Contact form">
      <div className="contact-form-heading">
        <span className="section-kicker">SEND A PROJECT ENQUIRY</span>
        <h2>Let's build something<br /><em>worth using.</em></h2>
        <p>Tell me what you have in mind. A few details are enough to start the conversation.</p>
      </div>
      {!directDeliveryAvailable && (
        <p className="contact-delivery-note">Direct form delivery is unavailable right now. Fill in the details below to prepare an email, or contact me directly by <a href={`mailto:${CONTACT_EMAIL}`}>email</a> or <a href="https://wa.me/2347077812780" target="_blank" rel="noreferrer">WhatsApp</a>.</p>
      )}
      <div className="contact-fields">
        <label htmlFor="contact-name">Full name</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Your name" minLength={2} maxLength={100} required />
        <label htmlFor="contact-email">Email address</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required />
        <label htmlFor="contact-enquiry">What can I help with?</label>
        <select id="contact-enquiry" name="enquiry" defaultValue="" required>
          <option value="" disabled>Select an enquiry type</option>
          <option>Website or web application</option>
          <option>Cybersecurity assessment</option>
          <option>Custom tool or automation</option>
          <option>Technical instruction</option>
          <option>Collaboration or something else</option>
        </select>
        <label htmlFor="contact-details">Project details</label>
        <textarea id="contact-details" name="details" rows={6} minLength={10} maxLength={5000} placeholder="What are you trying to build, improve, secure or learn?" required />
      </div>
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="cta-button contact-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "SENDING…" : status === "sent" ? "MESSAGE SENT ✓" : directDeliveryAvailable ? "SEND MESSAGE ↗" : "PREPARE EMAIL ↗"}
      </button>
      <p className={`contact-feedback ${status}`} role="status" aria-live="polite">{message}</p>
      {emailDraft && (
        <a className="cta-button contact-submit contact-email-draft" href={emailDraft}>OPEN EMAIL DRAFT ↗</a>
      )}
      <p className="contact-privacy">Your details are used only to respond to this enquiry.</p>
    </form>
  );
}
