"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { integrations, logoUrl } from "@/components/features/feature-data";
import { FeatureIcon } from "@/components/features/feature-universe";
import s from "@/components/features/features.module.css";

const openingBrands = [
  "Stripe",
  "Anthropic Claude",
  "Salesforce",
  "Slack",
  "Shopify",
  "Zapier",
  "HubSpot",
  "ChatGPT / OpenAI",
];
const orbit = [
  ...openingBrands.map((name) => integrations.find((tool) => tool[0] === name)!),
  ...integrations.filter((tool) => !openingBrands.includes(tool[0])),
];
const logosPerWave = 20;
const positions = Array.from({ length: logosPerWave }, (_, index) => {
  const angle = (index / logosPerWave) * Math.PI * 2 - Math.PI / 2;
  return [Math.cos(angle) * 475, Math.sin(angle) * 410, index % 2 ? 5 : -5];
});

export function DifyHero() {
  const root = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 760px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!root.current) return;
      if (media.matches) {
        root.current.style.setProperty("--flight", "1");
        return;
      }
      const rect = root.current.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, -rect.top / Math.max(1, rect.height - window.innerHeight)),
      );
      root.current.style.setProperty("--flight", String(progress));
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scroll, { passive: true, capture: true });
    window.addEventListener("resize", scroll);
    media.addEventListener("change", scroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll, { capture: true } as EventListenerOptions);
      window.removeEventListener("resize", scroll);
      media.removeEventListener("change", scroll);
    };
  }, [paused]);
  return (
    <section ref={root} className={s.flight} aria-label="Done-for-you Studio Escrow build">
      <div className={s.flightStage}>
        <div className={s.flightTop}>
          <span>STUDIO ESCROW / DONE-FOR-YOU</span>
          <button onClick={() => setPaused(!paused)} aria-pressed={paused}>
            {paused ? <Play size={14} /> : <Pause size={14} />}{" "}
            {paused ? "Resume depth" : "Pause depth"}
          </button>
        </div>
        <div className={s.orbit} aria-hidden="true">
          {orbit.map(([name, slug, category], i) => (
            <div
              key={name}
              className={s.orbitCard}
              style={
                {
                  "--x": `${positions[i % logosPerWave][0]}px`,
                  "--y": `${positions[i % logosPerWave][1]}px`,
                  "--r": `${positions[i % logosPerWave][2]}deg`,
                  "--wave": Math.floor(i / logosPerWave),
                } as CSSProperties
              }
            >
              {slug ? (
                <img
                  src={logoUrl(slug)}
                  alt=""
                  width={70}
                  height={70}
                  decoding="async"
                  style={
                    slug === "openai"
                      ? { background: "var(--f-ink)", borderRadius: 16, padding: 10 }
                      : undefined
                  }
                />
              ) : (
                <FeatureIcon index={category === "Developer" ? 1 : 4} />
              )}
              <span>{name}</span>
              <span className={s.orbitCategory}>{category}</span>
              <ArrowUpRight size={15} />
            </div>
          ))}
        </div>
        <div className={s.heroCopy}>
          <span className={s.eyebrow}>You run your business. We build the platform.</span>
          <h1>
            Done for you.
            <br />
            <span>Ready to run.</span>
          </h1>
          <p>
            We build your branding, website, CRM, lead connections, AI agents and workflows —
            <br className={s.desktopBreak} /> quoted to the scope you need and handed over ready.
          </p>
          <a href="#journey" className={s.primary}>
            Scope your build <ArrowDown size={17} />
          </a>
          <span className={s.micro}>Branding · Website · CRM · Connections · AI · Workflows</span>
        </div>
        <div className={s.flightBottom}>
          <span>BRANDING · CRM · AI · AUTOMATION</span>
          <a href="#journey">
            See how it works <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
