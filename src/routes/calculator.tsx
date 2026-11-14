import { createFileRoute } from "@tanstack/react-router";
import { routes } from "@/lib/routes";
import { CalculatorShowcase } from "@/components/features/calculator-showcase";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import s from "@/components/features/features.module.css";

export const Route = createFileRoute("/calculator")({
  head: () => {
    const meta = routes["calculator"];
    return {
      meta: [
        { title: meta ? meta.title : "Studio Escrow Health" },
        { name: "description", content: meta ? meta.description : "" },
        { name: "robots", content: "noindex, follow" },
        { property: "og:title", content: meta ? meta.title : "Studio Escrow Health" },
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
        <span className={s.eyebrow}>Savings calculator</span>
        <h1>Estimate the cost of separate tools.</h1>
        <p>Enter your own figures to compare what you spend today with a connected platform.</p>
      </section>
      <CalculatorShowcase />
      <section className={s.cta}>
        <span className={s.eyebrow}>Make room for what comes next</span>
        <h2>
          Want a real number?
          <br />
          We&apos;ll build your quote with you.
        </h2>
        <p>
          Tell us what is slowing you down. We&apos;ll map the tools, workflows and custom solutions
          around your business.
        </p>
        <div>
          <a className={s.primary} href="/schedule-demo">
            Build your workspace <ArrowUpRight size={18} />
          </a>
          <a href="/pricing">
            See pricing <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </main>
  );
}
