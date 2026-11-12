import { useState, useEffect, useMemo, type FormEvent } from "react";
import s from "../mortgage/mortgage.module.css";
import {
  DEMO_CALENDAR_ID,
  DEMO_LOCATION_ID,
  DEMO_CUSTOM_FIELDS,
  fetchCalendarFreeSlots,
  submitCalendarBooking,
  type FreeSlotsResponse,
} from "@/lib/booking";
import {
  postTrackingEvent,
  getTrackingSessionId,
  TRACKING_ID,
  TRACKING_LOCATION_ID,
  TRACKING_PROJECT_ID,
} from "@/lib/tracking";

const BUSINESS_TYPES = [
  "Healthcare practice",
  "Mortgage or real estate",
  "Agency or consultant",
  "Home services",
  "E-commerce",
  "Other",
];

const INTERESTS = [
  "Core Platform",
  "AI and Automation",
  "Workforce",
  "Medical Suite",
  "Mortgage Suite",
  "Custom build",
];

export function DemoForm() {
  const [submitted, setSubmitted] = useState(false);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const prefix = "demo-";

  const [slots, setSlots] = useState<FreeSlotsResponse>({});
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [viewMonth, setViewMonth] = useState(() => {
    const d = new Date();
    d.setDate(1);
    d.setHours(0, 0, 0, 0);
    return d;
  });

  useEffect(() => {
    const startMs = viewMonth.getTime();
    const end = new Date(viewMonth);
    end.setMonth(end.getMonth() + 1);
    end.setDate(0);
    end.setHours(23, 59, 59, 999);
    setSlotsLoading(true);
    fetchCalendarFreeSlots(DEMO_CALENDAR_ID, startMs, end.getTime())
      .then(setSlots)
      .catch(() => setSlots({}))
      .finally(() => setSlotsLoading(false));
  }, [viewMonth]);

  const availableDates = useMemo(
    () =>
      Object.keys(slots)
        .filter((d) => slots[d]?.slots?.length)
        .sort(),
    [slots],
  );

  const monthLabel = viewMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  function prevMonth() {
    const d = new Date(viewMonth);
    d.setMonth(d.getMonth() - 1);
    const today = new Date();
    today.setDate(1);
    today.setHours(0, 0, 0, 0);
    if (d < today) return;
    setViewMonth(d);
    setSelectedSlot("");
  }

  function nextMonth() {
    const d = new Date(viewMonth);
    d.setMonth(d.getMonth() + 1);
    setViewMonth(d);
    setSelectedSlot("");
  }

  function formatSlot(slot: string) {
    try {
      return new Date(slot).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      });
    } catch {
      return slot;
    }
  }

  function formatDate(date: string) {
    try {
      return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
    } catch {
      return date;
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const form = event.currentTarget;
    const data = new FormData(form);
    const fullName = String(data.get("fullName") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const businessName = String(data.get("businessName") || "");
    const businessType = String(data.get("businessType") || "");
    const interests = data.getAll("interests") as string[];
    const message = String(data.get("message") || "");

    const nameParts = fullName.trim().split(/\s+/);
    const firstName = nameParts[0] || fullName;
    const lastName = nameParts.slice(1).join(" ") || firstName;

    if (!selectedSlot) {
      setError("Please select an available time slot.");
      return;
    }

    setBooking(true);

    try {
      await submitCalendarBooking({
        locationId: DEMO_LOCATION_ID,
        calendarId: DEMO_CALENDAR_ID,
        firstName,
        lastName,
        email,
        phone: phone || "Not provided",
        selectedSlot,
        notes: message
          ? `${message}${businessName ? `\n\nBusiness: ${businessName}` : ""}`
          : businessName || undefined,
        customFields: [
          { id: DEMO_CUSTOM_FIELDS.businessType, field_value: businessType },
          { id: DEMO_CUSTOM_FIELDS.interests, field_value: interests.join(", ") },
        ],
      });

      postTrackingEvent(
        {
          type: "external_form_submission",
          timestamp: Date.now(),
          formId: "schedule-demo",
          formData: {
            first_name: firstName,
            last_name: lastName,
            email,
            phone: phone || undefined,
            calendar_notes: message || undefined,
            organization: businessName || undefined,
          },
          formLabels: {
            first_name: "Full name",
            last_name: "Full name",
            email: "Work email",
            phone: "Phone",
            calendar_notes: "Short message",
            organization: "Business name",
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
            source: "ai_studio",
            projectId: TRACKING_PROJECT_ID,
            formName: "Book a Demo",
          },
        },
        {
          customFields: {
            [DEMO_CUSTOM_FIELDS.businessType]: { value: businessType, label: "Business Type" },
            [DEMO_CUSTOM_FIELDS.interests]: { value: interests.join(", "), label: "Interests" },
          },
        },
      );

      setSubmitted(true);
    } catch (e) {
      setError("We could not complete your booking. Please try again or contact us directly.");
      console.error(e);
    } finally {
      setBooking(false);
    }
  }

  if (submitted) {
    return (
      <div className={s.calculatorResults} role="status" aria-live="polite">
        <h3 style={{ fontSize: 28 }}>Thank you. Your demo is booked.</h3>
        <p className={s.note}>
          We have sent a confirmation to your email. The Studio Escrow team will see you at your
          selected time. Need to reschedule? Just reply to that email.
        </p>
        <button
          type="button"
          className={s.primary}
          onClick={() => {
            setSubmitted(false);
            setSelectedSlot("");
          }}
          style={{ background: "var(--ink)", color: "var(--paper)" }}
        >
          <span>Book another demo</span>
        </button>
      </div>
    );
  }

  return (
    <form
      className={s.calculatorResults}
      onSubmit={handleSubmit}
      aria-label="Book a demo"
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
            Work email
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
          <label className={s.demoLabel} htmlFor={`${prefix}business`}>
            Business name
          </label>
          <input
            className={s.demoInput}
            id={`${prefix}business`}
            name="businessName"
            autoComplete="organization"
            required
          />
        </div>
      </div>

      <div className={s.demoField}>
        <label className={s.demoLabel} htmlFor={`${prefix}type`}>
          Business type
        </label>
        <select
          className={s.demoInput}
          id={`${prefix}type`}
          name="businessType"
          required
          defaultValue=""
        >
          <option value="" disabled>
            Select your business type
          </option>
          {BUSINESS_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>

      <fieldset className={s.demoFieldset}>
        <legend className={s.demoLabel}>
          What are you interested in? <span className={s.demoOptional}>(select any)</span>
        </legend>
        <div className={s.demoCheckGrid}>
          {INTERESTS.map((interest) => (
            <label key={interest} className={s.demoCheck}>
              <input type="checkbox" name="interests" value={interest} />
              <span>{interest}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={s.demoField}>
        <span className={s.demoLabel}>Choose a time</span>
        <div className={s.demoCalendar}>
          <div className={s.demoCalendarHeader}>
            <button
              type="button"
              className={s.demoCalNav}
              onClick={prevMonth}
              aria-label="Previous month"
            >
              ‹
            </button>
            <span>{monthLabel}</span>
            <button
              type="button"
              className={s.demoCalNav}
              onClick={nextMonth}
              aria-label="Next month"
            >
              ›
            </button>
          </div>
          {slotsLoading ? (
            <p className={s.note}>Loading availability…</p>
          ) : availableDates.length === 0 ? (
            <p className={s.note}>
              No slots available this month. Try the next month or contact us directly.
            </p>
          ) : (
            <div className={s.demoSlotList}>
              {availableDates.map((date) => {
                const daySlots = slots[date]?.slots || [];
                return (
                  <div key={date} className={s.demoSlotDay}>
                    <span className={s.demoSlotDate}>{formatDate(date)}</span>
                    <div className={s.demoSlotTimes}>
                      {daySlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          className={s.demoSlotBtn}
                          aria-pressed={selectedSlot === slot}
                          onClick={() => setSelectedSlot(slot)}
                        >
                          {formatSlot(slot)}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        {selectedSlot ? (
          <p className={s.note} style={{ marginTop: 8 }}>
            Selected:{" "}
            <strong>
              {new Date(selectedSlot).toLocaleString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
              })}
            </strong>
          </p>
        ) : null}
      </div>

      <div className={s.demoField}>
        <label className={s.demoLabel} htmlFor={`${prefix}message`}>
          Short message <span className={s.demoOptional}>(optional)</span>
        </label>
        <textarea
          className={s.demoInput}
          id={`${prefix}message`}
          name="message"
          rows={4}
          maxLength={1000}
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
        disabled={booking}
        style={{ background: "var(--ink)", color: "var(--paper)", opacity: booking ? 0.6 : 1 }}
      >
        <span>{booking ? "Booking…" : "Book a demo"}</span>
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
