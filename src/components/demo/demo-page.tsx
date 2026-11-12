import { href } from "@/lib/routes";
import { useState, type FormEvent } from "react";
import s from "../mortgage/mortgage.module.css";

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

const demoSteps = [
  {
    time: "Step 01 · Discovery",
    title: "Tell us about your business.",
    body: "Share your industry, team size and the tools you run today. The more we know about your current stack, the more useful your walkthrough will be.",
    channel: "Discovery call",
    status: "Scheduled",
    message:
      "We book a 30-minute call at a time that works for you. Bring your questions — we tailor the demo to your workflows, not a generic tour.",
    next: "We map your tools to the platform live.",
  },
  {
    time: "Step 02 · Live walkthrough",
    title: "See it with your business in mind.",
    body: "We walk through CRM, AI agents, automation, communications and (if relevant) the Medical or Mortgage Suite — mapped to how your team actually works.",
    channel: "Tailored demo",
    status: "Live",
    message:
      "A guided tour of the parts of the platform that matter to you: pipelines, unified inbox, AI agents, workflows and your industry suite.",
    next: "We outline the right plan and build.",
  },
  {
    time: "Step 03 · Plan & scope",
    title: "Get a plan that fits.",
    body: "We recommend the right plan, outline the done-for-you buildout and quote timeline — branding, website, CRM setup, lead-source connections, AI agents and workflows.",
    channel: "Recommendation",
    status: "Ready",
    message:
      "A written recommendation: the plan, the scope of the done-for-you buildout, and a timeline for going live.",
    next: "Decide when to start the build.",
  },
  {
    time: "Step 04 · Build & launch",
    title: "We set it up. You go live.",
    body: "Our team delivers the buildout — branding, website, CRM, integrations, AI agents and workflows — so you launch on a configured platform, not a blank dashboard.",
    channel: "Done-for-you",
    status: "In motion",
    message:
      "We handle the build: branding, website, CRM setup, integrations, AI agent configuration and workflow builds. You launch ready to run.",
    next: "Ongoing support after launch.",
  },
];

const faqs = [
  [
    "How long is the demo?",
    "About 30 minutes. We keep it focused on your industry and the workflows that matter to you — not a generic feature tour.",
  ],
  [
    "Do I need to prepare anything?",
    "Just a sense of the tools you use today and the problems you want to solve. If you have a process you want to automate or a conversation you want an AI agent to handle, bring it.",
  ],
  [
    "Is the buildout included?",
    "Done-for-you implementation is part of the offering. We scope it during the call and deliver branding, website, CRM setup, integrations, AI agents and workflows so you launch configured.",
  ],
  [
    "Is there a cost for the demo?",
    "No. The discovery call and tailored walkthrough are free. You decide whether to move forward with a plan and buildout afterward.",
  ],
  [
    "Can you show the Medical Suite or Mortgage Suite?",
    "Yes. Tell us your industry when you book and we tailor the walkthrough — including the HIPAA-ready Medical Suite or the done-for-you Mortgage Suite where relevant.",
  ],
  [
    "What happens after the call?",
    "We send a written recommendation with the right plan and a buildout timeline. You decide when to start. No pressure, no auto-charges.",
  ],
] as const;

export function DemoPage() {
  return (
    <main id="main" className={`${s.page} font-sans`}>
      <section className={s.hero}>
        <div className={s.breadcrumb}>
          <span>Studio Escrow / Book a Demo</span>
          <a href={href("features")}>Explore the platform →</a>
        </div>
        <span className={s.eyebrow}>Book a demo</span>
        <h1>
          See it<span>your way.</span>
        </h1>
        <div className={s.heroBottom}>
          <div>
            <h2>
              Walk through Studio Escrow
              <br />
              with your business in mind.
            </h2>
            <p>
              Tell us about your business and the tools you use today. We walk you through the plan
              and setup that fits — CRM, AI agents, automation, communications and (if relevant)
              the Medical or Mortgage Suite. The buildout is done for you.
            </p>
            <div className={s.actions}>
              <a className={s.primary} href="#form">
                Request your demo <span aria-hidden="true">→</span>
              </a>
              <a className={s.textLink} href="#journey">
                What to expect ↓
              </a>
            </div>
          </div>
          <div className={s.heroImage}>
            <img
              src="/mortgage-suite/intro.png"
              alt="A transparent glass house with blue reflections"
              width={1024}
              height={768}
              sizes="(max-width: 760px) 100vw, 45vw"
            />
            <span>Tailored. Guided. Done-for-you.</span>
          </div>
        </div>
        <div className={s.audience}>
          <a href={href("medicalSuite")}>Medical &amp; wellness</a>
          <a href={href("mortgageSuite")}>Mortgage</a>
          <a href={href("realEstateSuite")}>Real estate</a>
          <a href={href("doItForYou")}>Home services</a>
          <a href={href("agenciesConsultants")}>Agencies</a>
          <a href={href("features")}>E-commerce</a>
        </div>
      </section>

      <nav className={s.sectionNav} aria-label="Demo sections">
        <a href="#journey">What to expect</a>
        <a href="#form">Request your demo</a>
        <a href="#faq">Questions</a>
      </nav>

      <DemoJourney />

      <section id="form" className={`${s.section} ${s.calculator}`}>
        <div className={s.sectionHeading}>
          <span className={s.eyebrow}>Request your demo</span>
          <h2>
            Tell us about
            <br />
            your business.
          </h2>
          <p>
            Share a few details and the Studio Escrow team will follow up to schedule a tailored
            walkthrough. The more context you give us, the more useful the demo will be.
          </p>
        </div>
        <DemoForm />
      </section>

      <section className={s.cta}>
        <span className={s.eyebrow}>Not ready to book?</span>
        <h2>
          Explore the platform
          <br />
          first.
        </h2>
        <p>
          Browse the full feature set, compare plans, or read how Studio Escrow connects CRM, AI
          agents, automation and communications in one place — then book when you are ready.
        </p>
        <a className={s.lightButton} href={href("features")}>
          Explore features <span aria-hidden="true">→</span>
        </a>
      </section>

      <section id="faq" className={`${s.section} ${s.faq}`}>
        <div className={s.sectionHeading}>
          <span className={s.eyebrow}>Good questions. Clear answers.</span>
          <h2>
            Booking
            <br />
            a demo.
          </h2>
        </div>
        <div>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}

/* ── Scroll-driven what-to-expect timeline ──────────────────────── */
import { useEffect, useRef } from "react";

function DemoJourney() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-30% 0px -69% 0px", threshold: 0 },
    );
    root.current?.querySelectorAll("[data-step]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = demoSteps[active];

  return (
    <section id="journey" ref={root} className={s.nurture}>
      <div className={s.sectionHeading}>
        <span className={s.eyebrow}>What to expect</span>
        <h2>
          Four steps,
          <br />
          one clear path.
        </h2>
        <p>
          From discovery to launch — scroll through what happens after you request a demo. We tailor
          every step to your industry and the tools you use today.
        </p>
      </div>
      <div className={s.journeyGrid}>
        <div className={s.journeySteps}>
          {demoSteps.map((step, i) => (
            <article
              id={`demo-step-${i}`}
              key={i}
              data-step={i}
              data-active={active === i}
              className={s.journeyStep}
            >
              <span className={s.eyebrow}>{step.time}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <span className={s.stepLabel}>{String(i + 1).padStart(2, "0")} / 04</span>
            </article>
          ))}
        </div>
        <div className={s.stickyPreview}>
          <div className={s.workspaceHeader}>
            <span>Studio Escrow</span>
            <span className={s.exampleTag}>Demo journey</span>
          </div>
          <div className={s.status}>
            <span>Stage</span>
            <strong>{current.status}</strong>
          </div>
          <div className={s.message} key={active}>
            <span className={s.eyebrow}>{current.channel}</span>
            <p>{current.message}</p>
          </div>
          <div className={s.nextAction}>
            <span className={s.eyebrow}>Next</span>
            <p>{current.next}</p>
          </div>
          <div className={s.progressNav} aria-label="Demo stages">
            {demoSteps.map((step, i) => (
              <a
                key={i}
                href={`#demo-step-${i}`}
                aria-label={`View step ${i + 1}: ${step.channel}`}
                aria-current={active === i ? "step" : undefined}
                onClick={(event) => {
                  if (matchMedia("(max-width: 760px)").matches) event.preventDefault();
                  setActive(i);
                }}
              >
                <span />
              </a>
            ))}
          </div>
          <p className={s.note}>
            Example journey. Your timeline depends on your industry and scope.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Demo form (mortgage.module theme) ──────────────────────────── */
function DemoForm() {
  const [submitted, setSubmitted] = useState(false);
  const prefix = "demo-";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const payload = { ...Object.fromEntries(data.entries()), interests: data.getAll("interests") };
    console.log("[demo form] placeholder submission", payload);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className={s.calculatorResults} role="status" aria-live="polite">
        <h3 style={{ fontSize: 28 }}>Thank you. We received your details.</h3>
        <p className={s.note}>
          The Studio Escrow team will reach out to schedule your demo within one business day.
        </p>
        <button
          type="button"
          className={s.primary}
          onClick={() => setSubmitted(false)}
          style={{ background: "var(--ink)", color: "var(--paper)" }}
        >
          <span>Send another response</span>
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
        <select className={s.demoInput} id={`${prefix}type`} name="businessType" required defaultValue="">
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

      <button
        type="submit"
        className={s.primary}
        style={{ background: "var(--ink)", color: "var(--paper)" }}
      >
        <span>Book a demo</span>
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}