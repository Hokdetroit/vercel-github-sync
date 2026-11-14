import { createFileRoute } from "@tanstack/react-router";
import { routes, href } from "@/lib/routes";
import { faqGroups } from "@/lib/faq";
import s from "@/components/mortgage/mortgage.module.css";
import { PageSchema } from "@/components/site/page-schema";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { LastUpdated } from "@/components/site/last-updated";

const ALL_FAQS = faqGroups.flatMap((g) => g.items);

export const Route = createFileRoute("/faq")({
  head: () => {
    const meta = routes["faq"];
    return {
      meta: [
        { title: meta ? meta.title : "Studio Escrow" },
        { name: "description", content: meta ? meta.description : "" },
        { property: "og:title", content: meta ? meta.title : "Studio Escrow" },
        { property: "og:description", content: meta ? meta.description : "" },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PageComponent,
});

function PageComponent() {
  return (
    <>
      <PageSchema routeId="faq" faqs={ALL_FAQS} pageType="FAQPage" />
      <Breadcrumbs routeId="faq" />
      <main id="main" className={`${s.page} font-sans`}>
        <section className={s.hero}>
          <div className={s.breadcrumb}>
            <span>Studio Escrow / FAQ</span>
            <a href={href("contact")}>Still have questions? Contact us →</a>
          </div>
          <span className={s.eyebrow}>FAQ</span>
          <h1>
            Questions,<span>answered.</span>
          </h1>
          <div className={s.heroBottom}>
            <div>
              <h2>
                Pricing, the platform,
                <br />
                AI tools, and more.
              </h2>
              <p>
                Answers to common questions about Studio Escrow — pricing, the platform, AI tools,
                the Medical Suite, and getting started. Pick a topic below or reach out and we will
                walk through it with you.
              </p>
              <div className={s.actions}>
                <a className={s.primary} href={href("scheduleDemo")}>
                  Book a demo <span aria-hidden="true">→</span>
                </a>
                <a className={s.textLink} href="#faq-pricing">
                  Browse answers ↓
                </a>
              </div>
            </div>
            <div className={s.heroImage}>
              <div className={s.faqHeroPanel}>
                <span className={s.faqHeroBadge}>Help Center</span>
                <div className={s.faqHeroStats}>
                  <div>
                    <strong>{faqGroups.length}</strong>
                    <span>topics</span>
                  </div>
                  <div>
                    <strong>{faqGroups.reduce((n, g) => n + g.items.length, 0)}</strong>
                    <span>answers</span>
                  </div>
                  <div>
                    <strong>24/7</strong>
                    <span>AI assist</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={s.audience}>
            {faqGroups.map((g) => (
              <a key={g.id} href={`#${g.id}`}>
                {g.title}
              </a>
            ))}
          </div>
        </section>

        <nav className={s.sectionNav} aria-label="FAQ sections">
          {faqGroups.map((g) => (
            <a key={g.id} href={`#${g.id}`}>
              {g.title}
            </a>
          ))}
        </nav>

        {faqGroups.map((group, gi) => (
          <section
            id={group.id}
            key={group.id}
            className={`${s.section} ${gi % 2 === 1 ? s.nurture : ""}`}
          >
            <div className={s.sectionHeading}>
              <span className={s.eyebrow}>
                {String(gi + 1).padStart(2, "0")} / {String(faqGroups.length).padStart(2, "0")}
              </span>
              <h2>{group.title}</h2>
            </div>
            <div className={s.faqList}>
              {group.items.map((item) => (
                <details key={item.q}>
                  <summary>
                    {item.q}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}

        <section className={s.cta}>
          <span className={s.eyebrow}>Still have questions?</span>
          <h2>
            We will map it
            <br />
            with you.
          </h2>
          <p>
            Tell us about your business and the tools you use today, and we will walk you through
            the right setup — no obligation, just a clear answer for your situation.
          </p>
          <a className={s.lightButton} href={href("scheduleDemo")}>
            Book a demo <span aria-hidden="true">→</span>
          </a>
        </section>
        <LastUpdated date={routes.faq.lastModified} />
      </main>
    </>
  );
}
