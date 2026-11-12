import { useState, type FormEvent } from "react";
import s from "../mortgage/mortgage.module.css";
import {
  postTrackingEvent,
  getTrackingSessionId,
  TRACKING_ID,
  TRACKING_LOCATION_ID,
  TRACKING_PROJECT_ID,
} from "@/lib/tracking";

const CONTACT_TOPICS = [
  "General question",
  "Pricing & plans",
  "Medical Suite",
  "Mortgage Suite",
  "Real Estate Suite",
  "Integrations",
  "Support",
  "Partnership",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const prefix = "contact-";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const form = event.currentTarget;
    const data = new FormData(form);
    const fullName = String(data.get("fullName") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const topic = String(data.get("topic") || "");
    const message = String(data.get("message") || "");

    const nameParts = fullName.trim().split(/\s+/);
    const firstName = nameParts[0] || fullName;
    const lastName = nameParts.slice(1).join(" ") || firstName;

    setSending(true);
    try {
      postTrackingEvent(
        {
          type: "external_form_submission",
          timestamp: Date.now(),
          formId: "contact",
          formData: {
            first_name: firstName,
            last_name: lastName,
            email,
            phone: phone || undefined,
            calendar_notes: message || undefined,
          },
          formLabels: {
            first_name: "Full name",
            last_name: "Full name",
            email: "Email",
            phone: "Phone",
            calendar_notes: "Message",
          },
          url: typeof window !== "undefined" ? window.location.href : "",
          title: typeof document !== "undefined" ? document.title : "",
          path: typeof window !== "undefined" ? window.location.pathname : "",
          userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
          trackingId: TRACKING_ID,
          locationId: TRACKING_LOCATION_ID,
          projectId: TRACKING_PROJECT_ID,
          sessionId: getTrackingSessionId(),
          properties: {
            deviceType:
              typeof navigator !== "undefined" && /Mobile|Android|iPhone/i.test(navigator.userAgent)
                ? "mobile"
                : "desktop",
            source: "contact_page",
            projectId: TRACKING_PROJECT_ID,
            formName: "Contact",
            topic,
          },
        },
        {},
      );
      setSubmitted(true);
      form.reset();
    } catch (e) {
      setError("We could not send your message. Please try again or email us directly.");
      console.error(e);
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div className={s.calculatorResults} role="status" aria-live="polite">
        <h3 style={{ fontSize: 28 }}>Thank you. We received your message.</h3>
        <p className={s.note}>
          The Studio Escrow team will get back to you shortly. Need to reach us sooner? Reply to
          your confirmation email or book a demo directly.
        </p>
        <button
          type="button"
          className={s.primary}
          onClick={() => setSubmitted(false)}
          style={{ background: "var(--ink)", color: "var(--paper)" }}
        >
          <span>Send another message</span>
        </button>
      </div>
    );
  }

  return (
    <form
      className={s.calculatorResults}
      onSubmit={handleSubmit}
      aria-label="Contact Studio Escrow"
      style={{ gap: 22 }}
    >
      <div className={s.demoFieldRow}>
        <div className={s.demoField}>
          <label className={s.demoLabel} htmlFor={`${prefix}name`}>
            Full name
          </label>
          <input
            className={s.demoInput}
            id={`${prefix}name`}
            name="fullName"
            autoComplete="name"
            required
          />
        </div>
        <div className={s.demoField}>
          <label className={s.demoLabel} htmlFor={`${prefix}email`}>
            Email
          </label>
          <input
            className={s.demoInput}
            id={`${prefix}email`}
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className={s.demoFieldRow}>
        <div className={s.demoField}>
          <label className={s.demoLabel} htmlFor={`${prefix}phone`}>
            Phone <span className={s.demoOptional}>(optional)</span>
          </label>
          <input
            className={s.demoInput}
            id={`${prefix}phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
          />
        </div>
        <div className={s.demoField}>
          <label className={s.demoLabel} htmlFor={`${prefix}topic`}>
            What's this about?
          </label>
          <select
            className={s.demoInput}
            id={`${prefix}topic`}
            name="topic"
            required
            defaultValue=""
          >
            <option value="" disabled>
              Select a topic
            </option>
            {CONTACT_TOPICS.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
        </div>
      </div>

      <div className={s.demoField}>
        <label className={s.demoLabel} htmlFor={`${prefix}message`}>
          Message
        </label>
        <textarea
          className={s.demoInput}
          id={`${prefix}message`}
          name="message"
          rows={5}
          maxLength={1000}
          required
          aria-describedby={`${prefix}phi-note`}
        />
      </div>

      <p className={s.note} id={`${prefix}phi-note`}>
        <strong>Please do not include patient or health information in this form.</strong>
      </p>

      <label className={s.demoCheck}>
        <input type="checkbox" name="consent" value="yes" required />
        <span>I agree to be contacted by Studio Escrow about my inquiry by email or phone.</span>
      </label>

      {error ? (
        <p className={s.note} style={{ color: "var(--accent)" }}>
          <strong>{error}</strong>
        </p>
      ) : null}

      <button
        type="submit"
        className={s.primary}
        disabled={sending}
        style={{ background: "var(--ink)", color: "var(--paper)", opacity: sending ? 0.6 : 1 }}
      >
        <span>{sending ? "Sending…" : "Send message"}</span>
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
