import { href } from "@/lib/routes";
import { useState, useEffect, useRef } from "react";
import s from "../mortgage/mortgage.module.css";
import { DemoForm } from "./demo-form";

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
              and setup that fits — CRM, AI agents, automation, communications and (if relevant) the
              Medical or Mortgage Suite. The buildout is done for you.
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
          <a href="/agencies-consultants">Agencies</a>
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
            Share a few details, pick a time that works for you, and the Studio Escrow team will
            confirm your tailored walkthrough.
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
            <br />a demo.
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
