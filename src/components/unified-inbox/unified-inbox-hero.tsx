"use client";

import { ArrowDown } from "lucide-react";
import { integrations, logoUrl } from "@/components/features/feature-data";
import s from "@/components/features/features.module.css";
import u from "./unified-inbox.module.css";
import { stats } from "./unified-inbox-data";

// Unified inbox = communications only. Pull every social, messaging and
// email/communication system — nothing from CRM, payments, marketing, AI or dev.
const COMM_CATS = ["Communication", "Social & media"];
const commLogos = integrations
  .filter((tool) => COMM_CATS.includes(tool[2]) && tool[1])
  .map(([name, slug]) => ({ name, slug }));

// Split into two rows for the top and bottom marquees.
const mid = Math.ceil(commLogos.length / 2);
const topRow = commLogos.slice(0, mid);
const bottomRow = commLogos.slice(mid);

function Marquee({
  items,
  reverse,
}: {
  items: { name: string; slug: string }[];
  reverse?: boolean;
}) {
  // Duplicate the list so the loop is seamless.
  const loop = [...items, ...items];
  return (
    <div className={`${u.marquee} ${reverse ? u.marqueeReverse : ""}`} aria-hidden="true">
      <div className={u.marqueeTrack}>
        {loop.map((item, i) => (
          <span className={u.marqueeChip} key={`${item.slug}-${i}`}>
            <img
              src={logoUrl(item.slug)}
              alt=""
              width={26}
              height={26}
              decoding="async"
              loading="lazy"
            />
            {item.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function UnifiedInboxHero() {
  return (
    <section
      className={s.flight}
      aria-label="Studio Escrow Unified Inbox"
      style={{ height: "auto" }}
    >
      <div
        className={`${s.flightStage} ${u.heroStage}`}
        style={{ position: "relative", height: "100svh", minHeight: 640 }}
      >
        <Marquee items={topRow} />

        <div className={u.heroInner}>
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

          <div className={u.stats}>
            {stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <Marquee items={bottomRow} reverse />
      </div>
    </section>
  );
}
