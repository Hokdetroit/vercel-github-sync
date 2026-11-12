import { href } from "@/lib/routes";
import { AboutJourney } from "../about/about-journey";
import s from "../mortgage/mortgage.module.css";

const complianceSteps = [
  {
    time: "Layer 01 · Encryption",
    title: "Encrypted in transit and at rest.",
    body: "Communications across the platform — including patient messages in the Medical Suite — are encrypted. Data is handled with protection in mind at every layer, so a copied record is never a readable record.",
    channel: "Data protection",
    status: "Encrypted",
    message:
      "Every connection is encrypted end to end. Patient communications in the Medical Suite are encrypted in transit and at rest.",
    next: "Layer on access controls so the right people see the right data.",
  },
  {
    time: "Layer 02 · Access",
    title: "You decide who sees and changes what.",
    body: "Give each team member access to the parts of the platform they need. Agencies and consultants can run client accounts from one dashboard without exposing everything to everyone.",
    channel: "Access controls",
    status: "Scoped",
    message:
      "Per-team, per-role access. Agencies manage multiple client accounts from one dashboard without overexposing data.",
    next: "Add a Business Associate Agreement for healthcare work.",
  },
  {
    time: "Layer 03 · Healthcare",
    title: "The Medical Suite is HIPAA-ready.",
    body: "A Business Associate Agreement is available for the Medical Suite. It works alongside your existing EHR, with secure scheduling and encrypted patient communications — not a replacement for your compliance program, a foundation for it.",
    channel: "Medical Suite & BAA",
    status: "HIPAA-ready",
    message:
      "HIPAA-ready Medical Suite with a BAA available. Secure scheduling, intake and follow-up alongside your existing EHR.",
    next: "Clarify the shared responsibility model.",
  },
  {
    time: "Layer 04 · Responsibility",
    title: "Shared responsibility, clearly drawn.",
    body: "Studio Escrow provides HIPAA-ready tools. How they are configured and used, and the policies around them, remain the responsibility of each practice. We build the secure foundation; you own the program.",
    channel: "Responsibility",
    status: "Shared",
    message:
      "We provide HIPAA-ready tools. Configuration, usage and the policies around them are the responsibility of each practice.",
    next: "Talk it through with our team before you launch.",
  },
];

const infrastructure = [
  [
    "Data protection",
    "One system of record.",
    "Your business data is handled with protection in mind across the platform. Keeping data in one connected system reduces copies spread across separate tools — fewer places for data to leak, fewer tools to audit.",
  ],
  [
    "Access controls",
    "Decide who sees what.",
    "Give each team member access to the parts of the platform they need. Account oversight lets agencies and consultants run client accounts from one dashboard. Your team configures access settings for your business.",
  ],
  [
    "Medical Suite & BAA",
    "HIPAA-ready, with a BAA.",
    "The Medical Suite is HIPAA-ready. A Business Associate Agreement is available for the Medical Suite. It works alongside your existing EHR, with secure scheduling and encrypted patient communications.",
  ],
  [
    "Responsibility model",
    "We build it. You own it.",
    "Each practice remains responsible for its own HIPAA compliance program. Studio Escrow provides HIPAA-ready tools — how they are configured and used, and the policies around them, are the responsibility of each practice.",
  ],
  [
    "One system of record",
    "Fewer copies, less risk.",
    "Keeping data in one connected platform reduces copies spread across separate tools. One record per customer means one place to secure, one place to audit, one place to control access.",
  ],
  [
    "Review before launch",
    "Confirm your configuration.",
    "Confirm how your data is stored and handled for your plan during onboarding. We walk through storage, access and retention with you before anything goes live.",
  ],
] as const;

const faqs = [
  [
    "Is Studio Escrow HIPAA compliant?",
    "The Medical Suite is HIPAA-ready and a Business Associate Agreement is available. Each practice remains responsible for its own HIPAA compliance program — we provide the secure tools, you own the policies around them.",
  ],
  [
    "Is a Business Associate Agreement available?",
    "Yes. A BAA is available for the Medical Suite, covering the secure scheduling, intake and patient communications tools that handle protected health information.",
  ],
  [
    "How is data encrypted?",
    "Communications across the platform — including patient messages in the Medical Suite — are encrypted in transit and at rest. Data is handled with protection in mind at every layer.",
  ],
  [
    "Who controls access to my data?",
    "You do. Each team member gets access to the parts of the platform they need. Agencies and consultants can run client accounts from one dashboard. Your team configures access settings for your business.",
  ],
  [
    "Does Studio Escrow replace my EHR?",
    "No. The Medical Suite works alongside your existing EHR, with secure scheduling and encrypted patient communications. It connects to, rather than replaces, the systems you already run.",
  ],
  [
    "How do I confirm my security configuration?",
    "During onboarding we walk through how your data is stored and handled for your plan. You confirm storage, access and retention before anything goes live.",
  ],
] as const;

export function CompliancePage() {
  return (
    <main id="main" className={`${s.page} font-sans`}>
      <section className={s.hero}>
        <div className={s.breadcrumb}>
          <span>Studio Escrow / Compliance &amp; Security</span>
          <a href={href("features")}>Explore the platform →</a>
        </div>
        <span className={s.eyebrow}>Compliance &amp; Security</span>
        <h1>
          Secure<span>by design.</span>
        </h1>
        <div className={s.heroBottom}>
          <div>
            <h2>
              How we approach
              <br />
              your data.
            </h2>
            <p>
              Data protection, access controls and a HIPAA-ready Medical Suite with a Business
              Associate Agreement — built into one connected platform, not bolted on. We provide the
              secure foundation; you own the compliance program around it.
            </p>
            <div className={s.actions}>
              <a className={s.primary} href={href("scheduleDemo")}>
                Book a demo <span aria-hidden="true">→</span>
              </a>
              <a className={s.textLink} href="#layers">
                Security layers ↓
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
            <span>Encrypted. Scoped. HIPAA-ready.</span>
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

      <nav className={s.sectionNav} aria-label="Compliance sections">
        <a href="#layers">Security layers</a>
        <a href="#infrastructure">Infrastructure</a>
        <a href="#faq">Questions</a>
      </nav>

      <ComplianceJourney />

      <section id="infrastructure" className={`${s.section} ${s.featureSection}`}>
        <div className={s.sectionHeading}>
          <span className={s.eyebrow}>One platform. Every layer secured.</span>
          <h2>
            The infrastructure
            <br />
            behind your data.
          </h2>
          <p>Open a layer to see how it fits into the connected, secure operating system.</p>
        </div>
        <div className={s.featureList}>
          {infrastructure.map(([title, subtitle, body], i) => (
            <details key={title} open={i === 0}>
              <summary>
                <div>
                  <h3>{title}</h3>
                  <p>{subtitle}</p>
                </div>
                <span aria-hidden="true">+</span>
              </summary>
              <p>{body}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={s.cta}>
        <span className={s.eyebrow}>Questions about compliance?</span>
        <h2>
          Talk it through
          <br />
          with our team.
        </h2>
        <p>
          Security and compliance decisions are specific to your business. Tell us about your
          practice, your tools and your requirements, and we will walk through the right setup
          before anything goes live.
        </p>
        <a className={s.lightButton} href={href("contact")}>
          Contact us <span aria-hidden="true">→</span>
        </a>
      </section>

      <section id="faq" className={`${s.section} ${s.faq}`}>
        <div className={s.sectionHeading}>
          <span className={s.eyebrow}>Good questions. Clear answers.</span>
          <h2>
            Compliance
            <br />
            &amp; security.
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

/* ── Scroll-driven security-layers timeline ──────────────────────── */
import { useEffect, useRef, useState } from "react";

function ComplianceJourney() {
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

  const current = complianceSteps[active];

  return (
    <section id="layers" ref={root} className={s.nurture}>
      <div className={s.sectionHeading}>
        <span className={s.eyebrow}>Security, layer by layer</span>
        <h2>
          Four layers,
          <br />
          one secure platform.
        </h2>
        <p>
          Scroll through the security stack — from encryption and access controls to the HIPAA-ready
          Medical Suite and the shared responsibility model.
        </p>
      </div>
      <div className={s.journeyGrid}>
        <div className={s.journeySteps}>
          {complianceSteps.map((step, i) => (
            <article
              id={`compliance-step-${i}`}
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
            <span className={s.exampleTag}>Security stack</span>
          </div>
          <div className={s.contact}>
            <span className={s.avatar}>SE</span>
            <div>
              <strong>Studio Escrow</strong>
              <p>Compliance &amp; security</p>
            </div>
          </div>
          <div className={s.status}>
            <span>Layer</span>
            <strong>{current.status}</strong>
          </div>
          <div className={s.message} key={active}>
            <span className={s.eyebrow}>{current.channel}</span>
            <p>{current.message}</p>
          </div>
          <div className={s.nextAction}>
            <span className={s.eyebrow}>Next layer</span>
            <p>{current.next}</p>
          </div>
          <div className={s.progressNav} aria-label="Security layers">
            {complianceSteps.map((step, i) => (
              <a
                key={i}
                href={`#compliance-step-${i}`}
                aria-label={`View layer ${i + 1}: ${step.channel}`}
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
            Security overview. Confirm specifics for your plan during onboarding.
          </p>
        </div>
      </div>
    </section>
  );
}
