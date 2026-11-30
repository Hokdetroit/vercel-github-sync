import { createFileRoute } from "@tanstack/react-router";
import { Check, ArrowRight, ChevronDown } from "lucide-react";
import { routes, livePaths } from "@/lib/routes";
import { PLANS, HIPAA_RESPONSIBILITY } from "@/lib/site-config";
import s from "@/components/pricing/pricing.module.css";
import { PageSchema } from "@/components/site/page-schema";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { LastUpdated } from "@/components/site/last-updated";

export const Route = createFileRoute("/pricing")({
  head: () => {
    const meta = routes.pricing;
    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PricingPage,
});

const INCLUDED = [
  "HIPAA-ready CRM and patient records",
  "Two-way patient messaging (SMS and email)",
  "AI medical receptionist",
  "Scheduling, calendars and reminders",
  "Reviews and reputation tools",
  "Patient portals and lab report AI",
  "Funnels, websites, forms and workflows",
  "Team workforce tools in the same covered environment",
  "AI Studio with Claude",
  "Signed Business Associate Agreement (BAA)",
];

const FAQS = [
  {
    q: "What does the HIPAA Suite cost?",
    a: `The HIPAA Suite is ${PLANS.hipaaSuite.label}. It is the only plan we sell — one platform, one monthly price, with a signed BAA. Onboarding is quoted on the demo call. Calls, texts, email and AI usage are billed by usage, with rates reviewed on the demo call.`,
  },
  {
    q: "Is there a cheaper plan I can start with?",
    a: "No. There is one offer — the HIPAA Suite — so you start on the full platform from day one. There is no lower tier, no Growth plan, and no free trial.",
  },
  {
    q: "Are there usage charges beyond the monthly price?",
    a: "Yes. Calls, texts, email and AI usage are billed by usage, with rates reviewed on the demo call. Optional ongoing management is quoted on the demo call. Confirm your total cost, limits and allowances before subscribing.",
  },
  {
    q: "Is the HIPAA Suite HIPAA compliant?",
    a: `The HIPAA Suite is HIPAA-ready and comes with a signed BAA. ${HIPAA_RESPONSIBILITY}`,
  },
  {
    q: "Does it replace my EMR?",
    a: "No. It works alongside your EMR, and can add custom-built clinical charting if you want charting in the same system.",
  },
  {
    q: "Who builds and sets it up?",
    a: "We build and configure it with you, and optional ongoing management is available. Onboarding is quoted on your demo call.",
  },
];

function PricingPage() {
  const plan = PLANS.hipaaSuite;
  const ctaHref = "/schedule-demo?lane=medical&from=/pricing";

  return (
    <div className={s.page}>
      <PageSchema routeId="pricing" faqs={FAQS} />
      <Breadcrumbs routeId="pricing" />

      {/* Blue Hero */}
      <section className={s.hero} aria-labelledby="pricing-title">
        <div className={s.heroInner}>
          <span className={s.eyebrow}>Pricing</span>
          <h1 id="pricing-title" className={s.heroTitle}>
            One platform.
            <br />
            One offer. $697 / month.
          </h1>
          <p className={s.heroSub}>
            {plan.tagline}. Onboarding is quoted on the demo call. Calls, texts, email and AI usage
            are billed by usage.
          </p>
        </div>
      </section>

      {/* Main Sheet */}
      <div className={s.sheet}>
        <div className={s.container}>
          {/* Single HIPAA Suite Card */}
          <div className={s.singleCardWrap}>
            <div className={`${s.card} ${s.cardFeatured}`}>
              <div className={s.cardHead}>
                <div className={s.cardTitleRow}>
                  <h3 className={s.cardName}>{plan.name}</h3>
                  <span className={s.popularBadge}>One offer</span>
                </div>
                <p className={s.cardTagline}>{plan.tagline}</p>
              </div>

              <div className={s.priceRow}>
                <span className={s.amount}>${plan.price}</span>
                <span className={s.unit}>{plan.unit}</span>
              </div>

              <p className={s.audience}>{plan.audience}</p>

              <ul className={s.featureList}>
                {plan.features.map((feature) => (
                  <li key={feature} className={s.featureItem}>
                    <Check size={16} strokeWidth={2} className={s.checkIcon} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a href={ctaHref} className={`${s.cardCta} ${s.cardCtaPrimary}`}>
                <span>Book a demo</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <p className={s.pricingNote}>
            Prices in USD. Calls, texts, email and AI usage are billed by usage, with rates reviewed
            on the demo call. Onboarding is quoted on the demo call. {HIPAA_RESPONSIBILITY}
          </p>

          {/* What's included grid */}
          <section className={s.compareSection} aria-labelledby="included-title">
            <div className={s.sectionHead}>
              <h2 id="included-title" className={s.sectionTitle}>
                Everything in the <strong>HIPAA Suite</strong>
              </h2>
              <p className={s.sectionSub}>
                One monthly price, one platform, one signed BAA. No tiers to move between.
              </p>
            </div>

            <ul className={s.usageGrid}>
              {INCLUDED.map((item) => (
                <li key={item} className={s.usageCard}>
                  <Check size={18} strokeWidth={2} className={s.checkIcon} />
                  <h3 className={s.usageCardTitle}>{item}</h3>
                </li>
              ))}
            </ul>
          </section>

          {/* Pay for What You Actually Use */}
          <section className={s.usageSection} aria-labelledby="usage-title">
            <div className={s.sectionHead}>
              <h2 id="usage-title" className={s.sectionTitle}>
                Pay for what you <strong>actually use</strong>
              </h2>
              <p className={s.sectionSub}>
                The $697/month covers the platform. Usage-based services are billed separately so
                you never pay for capacity you do not need.
              </p>
            </div>

            <ul className={s.usageGrid}>
              <li className={s.usageCard}>
                <h3 className={s.usageCardTitle}>Messaging</h3>
                <p className={s.usageCardBody}>
                  SMS and email sending is billed by usage on top of your plan.
                </p>
              </li>
              <li className={s.usageCard}>
                <h3 className={s.usageCardTitle}>Calling</h3>
                <p className={s.usageCardBody}>
                  Voice minutes and phone numbers are charged as you use them.
                </p>
              </li>
              <li className={s.usageCard}>
                <h3 className={s.usageCardTitle}>AI usage</h3>
                <p className={s.usageCardBody}>
                  AI agent conversations and generation draw from usage allowances.
                </p>
              </li>
              <li className={s.usageCard}>
                <h3 className={s.usageCardTitle}>Onboarding</h3>
                <p className={s.usageCardBody}>
                  Onboarding is quoted on the demo call. Optional ongoing management is quoted on
                  the demo call.
                </p>
              </li>
            </ul>
          </section>

          {/* FAQ */}
          <section className={s.faqSection} aria-labelledby="faq-title">
            <div className={s.faqGrid}>
              <h2 id="faq-title" className={s.faqTitle}>
                Questions, <strong>answered</strong>
              </h2>
              <div className={s.faqList}>
                {FAQS.map((faq) => (
                  <details key={faq.q} className={s.faqItem}>
                    <summary className={s.faqSummary}>
                      <span>{faq.q}</span>
                      <ChevronDown className={s.faqIcon} />
                    </summary>
                    <p className={s.faqAnswer}>{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Closing Call to Action */}
      <section className={s.closing} aria-labelledby="closing-title">
        <div className={s.closingInner}>
          <h2 id="closing-title" className={s.closingTitle}>
            See the platform.
            <strong>Book a demo.</strong>
          </h2>
          <div className={s.closingActions}>
            <a href="/schedule-demo?lane=medical&from=/pricing" className={s.btnPrimary}>
              <span>Book a demo</span>
              <ArrowRight size={15} />
            </a>
            <a href="/features" className={s.btnGhost}>
              <span>Explore features</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
      <LastUpdated date={routes.pricing.lastModified} />
    </div>
  );
}
