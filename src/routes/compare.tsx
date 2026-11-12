import { createFileRoute } from "@tanstack/react-router";
import { routes } from "@/lib/routes";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import s from "@/components/features/features.module.css";

const ROWS = [
  "CRM and contacts",
  "Messaging inbox",
  "Websites and funnels",
  "Calendars and booking",
  "Workflow automation",
  "AI tools",
  "Reporting",
  "Number of vendors and bills",
  "Setup and support",
];

export const Route = createFileRoute("/compare")({
  head: () => {
    const meta = routes["compare"];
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
    <main id="main" className={`${s.page} font-sans`}>
      <section className={s.heroSection}>
        <span className={s.eyebrow}>Compare</span>
        <h1>One platform, or a stack of separate tools?</h1>
        <p>
          A plain-language look at running your business on Studio Escrow versus using separate,
          disconnected tools.
        </p>
      </section>
      <section className={s.compareSection}>
        <div className={s.sectionIntro}>
          <div>
            <span className={s.eyebrow}>Side by side</span>
            <h2>
              Studio Escrow
              <br />
              <span>vs. separate tools.</span>
            </h2>
          </div>
          <p>Same jobs, different approaches. See where a connected platform changes the work.</p>
        </div>
        <div className={s.compareWrap}>
          <table className={s.compareTable}>
            <caption className={s.srOnly}>Studio Escrow compared with using separate tools</caption>
            <thead>
              <tr>
                <th scope="col">Area</th>
                <th scope="col" className={s.compareFeatured}>
                  Studio Escrow
                </th>
                <th scope="col">Separate tools</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row}>
                  <th scope="row" className={s.compareRowLabel}>
                    {row}
                  </th>
                  <td className={s.compareFeatured}>
                    <span className={s.compareCell}>To be confirmed</span>
                  </td>
                  <td>
                    <span className={s.compareCell}>To be confirmed</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.note}>
          Illustrative comparison, not guaranteed outcomes. Features and availability vary by plan,
          provider and configuration. <a href="/pricing">Compare plans &rarr;</a>
        </p>
      </section>
      <section className={s.cta}>
        <span className={s.eyebrow}>Make room for what comes next</span>
        <h2>
          See the difference
          <br />
          for yourself.
        </h2>
        <p>
          Tell us what is slowing you down. We&apos;ll map the tools, workflows and custom solutions
          around your business.
        </p>
        <div>
          <a className={s.primary} href="/schedule-demo">
            Book a demo <ArrowUpRight size={18} />
          </a>
          <a href="/calculator">
            Try the calculator <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </main>
  );
}
