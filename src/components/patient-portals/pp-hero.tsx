"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Pause, Play, ShieldCheck } from "lucide-react";
import { integrations, logoUrl } from "@/components/features/feature-data";
import { FeatureIcon } from "@/components/features/feature-universe";
import s from "@/components/features/features.module.css";

const openingBrands = [
  "Anthropic Claude",
  "ChatGPT / OpenAI",
  "Salesforce",
  "Slack",
  "Stripe",
  "Zapier",
  "HubSpot",
  "Shopify",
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

export function PatientPortalsHero() {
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
    <section ref={root} className={s.flight} aria-label="Custom patient portals and EMR">
      <div className={s.flightStage}>
        <div className={s.flightTop}>
          <span>STUDIO ESCROW / PATIENT PORTALS</span>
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
          <span className={s.eyebrow}>
            <ShieldCheck size={16} /> Custom patient portals & EMR
          </span>
          <h1>
            Care, connected.
            <br />
            <span>Records, secured.</span>
          </h1>
          <p>
            Custom EMR systems, authenticated patient portals, encrypted cloud storage and
            <br className={s.desktopBreak} /> HIPAA-ready workflows — built around your practice.
          </p>
          <a href="#architecture" className={s.primary}>
            Explore the architecture <ArrowDown size={17} />
          </a>
          <span className={s.micro}>
            EMR · Portals · Cloud storage · HIPAA · At-home diagnostics
          </span>
        </div>
        <div className={s.flightBottom}>
          <span>EMR · PORTALS · CLOUD · HIPAA</span>
          <a href="#architecture">
            Scroll to explore <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
