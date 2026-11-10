"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { integrations, logoUrl } from "@/components/features/feature-data";
import { FeatureIcon } from "@/components/features/feature-universe";
import s from "@/components/features/features.module.css";
import u from "./unified-inbox.module.css";
import { stats } from "./unified-inbox-data";

// Unified inbox = communications only. Pull every social, messaging and
// email/communication system — nothing from CRM, payments, marketing, AI or dev.
const COMM_CATS = ["Communication", "Social & media"];
const openingBrands = [
  "Gmail",
  "Twilio",
  "Slack",
  "Instagram",
  "Facebook",
  "TikTok",
  "Mailgun",
  "YouTube",
  "LinkedIn",
];
const orbit = [
  ...openingBrands.map((name) => integrations.find((tool) => tool[0] === name)!).filter(Boolean),
  ...integrations.filter((tool) => COMM_CATS.includes(tool[2]) && !openingBrands.includes(tool[0])),
];
const logosPerWave = 20;
const positions = Array.from({ length: logosPerWave }, (_, index) => {
  const angle = (index / logosPerWave) * Math.PI * 2 - Math.PI / 2;
  return [Math.cos(angle) * 475, Math.sin(angle) * 410, index % 2 ? 5 : -5];
});

export function UnifiedInboxHero() {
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
    <section ref={root} className={s.flight} aria-label="Studio Escrow Unified Inbox">
      <div className={s.flightStage}>
        <div className={s.flightTop}>
          <span>STUDIO ESCROW / UNIFIED INBOX</span>
          <button onClick={() => setPaused(!paused)} aria-pressed={paused}>
            {paused ? <Play size={14} /> : <Pause size={14} />}{" "}
            {paused ? "Resume depth" : "Pause depth"}
          </button>
        </div>
        <div className={`${s.orbit} ${u.orbitSpin}`} aria-hidden="true">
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
          <span className={s.eyebrow}>Every channel. One inbox. One record.</span>
          <h1>
            Unified inbox.
            <br />
            <span>One conversation.</span>
          </h1>
          <p>
            SMS, email, social, webchat and calls — all in one inbox,
            <br className={s.desktopBreak} /> tied to the same contact and the same history.
          </p>
          <a href="#journey" className={s.primary}>
            See how it works <ArrowDown size={17} />
          </a>
          <span className={s.micro}>AI triage · contact match · routing · workflows · consent</span>
        </div>
        <div className={u.stats}>
          {stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <div className={s.flightBottom}>
          <span>SMS · EMAIL · SOCIAL · WEBCHAT · CALLS</span>
          <a href="#journey">
            Explore the inbox <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
