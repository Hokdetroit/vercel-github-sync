import { useState, useEffect, useRef } from "react";
import { href } from "@/lib/routes";
import s from "../mortgage/mortgage.module.css";
import { ContactForm } from "./contact-form";

const contactChannels = [
  {
    label: "Sales & demos",
    value: "Book a walkthrough",
    detail: "See the platform mapped to your business.",
    href: href("scheduleDemo"),
  },
  {
    label: "Support",
    value: "Knowledge Base",
    detail: "Guides for getting started, CRM, AI and the suites.",
    href: href("knowledgeBase"),
  },
  {
    label: "Questions",
    value: "FAQ",
    detail: "Answers about pricing, the platform and getting set up.",
    href: href("faq"),
  },
  {
    label: "Security",
    value: "Compliance & Security",
    detail: "How we approach data protection and HIPAA-ready workflows.",
    href: href("complianceSecurity"),
  },
];

const responseSteps = [
  {
    time: "Step 01 · Received",
    title: "Your message lands in our inbox.",
    body: "Every contact submission is routed to the right team — sales, support or partnerships — and logged against your record so nothing falls through the cracks.",
    channel: "Inbound",
    status: "Received",
    message:
      "We acknowledge your message right away. A confirmation goes to your email so you know it reached us.",
    next: "We triage and assign it to the right specialist.",
  },
  {
    time: "Step 02 · Review",
    title: "The right team picks it up.",
    body: "Your message is reviewed by the specialist who knows your industry — healthcare, mortgage, real estate, agencies or general platform questions.",
    channel: "Review",
    status: "In review",
    message:
      "We read your message in full, check your account context if you have one, and decide the best way to help.",
    next: "We craft a clear, useful reply.",
  },
  {
    time: "Step 03 · Reply",
    title: "You get a real answer.",
    body: "We reply with specifics — the right plan, the right suite, a demo offer, or a direct answer to your question. No generic templates.",
    channel: "Reply",
    status: "Replied",
    message:
      "A tailored response lands in your inbox, usually within one business day. If it makes sense, we include a link to book a walkthrough.",
    next: "We stay available for follow-ups.",
  },
  {
    time: "Step 04 · Follow-up",
    title: "We keep the door open.",
    body: "If you have more questions, want to compare plans, or are ready to start, we are one reply away — and the buildout can be done for you.",
    channel: "Ongoing",
    status: "Open",
    message:
      "Your conversation stays open. Reply any time and the same team picks it back up with full context.",
    next: "Whenever you're ready, we move forward together.",
  },
];

const faqs = [
  [
    "How quickly will I hear back?",
    "Most messages get a reply within one business day. If you need something sooner, book a demo and we'll connect you directly with the right specialist.",
  ],
  [
    "Can I ask about a specific suite?",
    "Yes. Pick the relevant topic in the form — Medical Suite, Mortgage Suite, Real Estate Suite or Integrations — and your message goes to the team that knows that product.",
  ],
  [
    "Is my information secure?",
    "We treat your details with care. Please do not include patient or health information in the contact form. For HIPAA-ready workflows, ask us about the Medical Suite and a signed BAA.",
  ],
  [
    "What if I just want pricing?",
    "Select 'Pricing & plans' as your topic. You can also compare every plan side by side on the pricing page, or use the savings calculator to estimate your consolidation.",
  ],
] as const;

export function ContactPage() {
  return (
    <main id="main" className={`${s.page} font-sans`}>
      <section className={s.hero}>
        <div className={s.breadcrumb}>
          <span>Studio Escrow / Contact</span>
          <a href={href("features")}>Explore the platform →</a>
        </div>
        <span className={s.eyebrow}>Contact</span>
        <h1>
          Let's<span>talk.</span>
        </h1>
        <div className={s.heroBottom}>
          <div>
            <h2>
              Questions about the platform,
              <br />
              plans or getting set up?
            </h2>
            <p>
              Send us a message and the right team will get back to you — usually within one
              business day. Tell us what you're trying to do and we'll point you to the right plan,
              suite or walkthrough.
            </p>
            <div className={s.actions}>
              <a className={s.primary} href="#form">
                Send a message <span aria-hidden="true">→</span>
              </a>
              <a className={s.textLink} href="#response">
                What happens next ↓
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
            <span>Real people. Real answers.</span>
          </div>
        </div>
        <div className={s.audience}>
          <a href={href("medicalSuite")}>Medical &amp; wellness</a>
          <a href={href("mortgageSuite")}>Mortgage</a>
          <a href={href("realEstateSuite")}>Real estate</a>
          <a href={href("doItForYou")}>Home services</a>
          <a href="/agencies-consultants">Agencies</a>
          <a href={href("features")}>E-commerce</a>
        </div>
      </section>

      <nav className={s.sectionNav} aria-label="Contact sections">
        <a href="#channels">Other ways to reach us</a>
        <a href="#form">Send a message</a>
        <a href="#response">What happens next</a>
        <a href="#faq">Questions</a>
      </nav>

      <section id="channels" className={s.section} style={{ background: "var(--paper)" }}>
        <div className={s.sectionHeading}>
          <span className={s.eyebrow}>Other ways to reach us</span>
          <h2>
            The right door,
            <br />
            every time.
          </h2>
          <p>
            Not sure where to start? Pick the path that fits — a demo, the knowledge base, the FAQ
            or our security overview. Each one gets you to the right team faster.
          </p>
        </div>
        <div className={s.calculatorGrid} style={{ marginTop: 40 }}>
          {contactChannels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              className={s.calculatorResults}
              style={{ gap: 10 }}
            >
              <span className={s.eyebrow}>{channel.label}</span>
              <h3 style={{ fontSize: 26 }}>{channel.value}</h3>
              <p className={s.note}>{channel.detail}</p>
              <span className={s.textLink} style={{ marginTop: 8 }}>
                Go there →
              </span>
            </a>
          ))}
        </div>
      </section>

      <section id="form" className={`${s.section} ${s.calculator}`}>
        <div className={s.sectionHeading}>
          <span className={s.eyebrow}>Send a message</span>
          <h2>
            Tell us
            <br />
            what you need.
          </h2>
          <p>
            Share a few details and pick a topic. The right specialist will reply — usually within
            one business day. The more context you give, the more useful our answer will be.
          </p>
        </div>
        <ContactForm />
      </section>

      <ResponseJourney />

      <section className={s.cta}>
        <span className={s.eyebrow}>Prefer to see it first?</span>
        <h2>
          Book a walkthrough
          <br />
          instead.
        </h2>
        <p>
          Sometimes a 30-minute demo answers more than an email can. Book a tailored walkthrough and
          we'll map the platform — CRM, AI agents, automation and your industry suite — to how your
          team actually works.
        </p>
        <a className={s.lightButton} href={href("scheduleDemo")}>
          Book a demo <span aria-hidden="true">→</span>
        </a>
      </section>

      <section id="faq" className={`${s.section} ${s.faq}`}>
        <div className={s.sectionHeading}>
          <span className={s.eyebrow}>Good questions. Clear answers.</span>
          <h2>
            Contacting
            <br />
            us.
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

function ResponseJourney() {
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

  const current = responseSteps[active];

  return (
    <section id="response" ref={root} className={s.nurture}>
      <div className={s.sectionHeading}>
        <span className={s.eyebrow}>What happens next</span>
        <h2>
          From your message
          <br />
          to a real answer.
        </h2>
        <p>
          Scroll through what happens after you hit send. Every message is routed, reviewed and
          answered by a real person — not a queue.
        </p>
      </div>
      <div className={s.journeyGrid}>
        <div className={s.journeySteps}>
          {responseSteps.map((step, i) => (
            <article
              id={`contact-step-${i}`}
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
            <span className={s.exampleTag}>Contact flow</span>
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
          <div className={s.progressNav} aria-label="Contact stages">
            {responseSteps.map((step, i) => (
              <a
                key={i}
                href={`#contact-step-${i}`}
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
          <p className={s.note}>Example flow. Response times depend on volume and your inquiry.</p>
        </div>
      </div>
    </section>
  );
}
