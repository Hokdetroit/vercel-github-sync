"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { integrations, logoUrl } from "../features/feature-data";
import s from "./studio.module.css";

/* Orbit setup — same logic as FeatureUniverse but tuned for AI Studio.
   Extra AI/communication brands (OpenClaw, SMS, Email) are appended to the
   source integrations list so they appear in the scattered orbit. */

type Brand = [name: string, slug: string, category: string];

/* Brands that are NOT in the source `integrations` list — provide their
   [name, slug, category] tuples directly so they still render with a
   local logo. */
const extraBrands: Brand[] = [
  ["OpenClaw", "openclaw", "AI & automation"],
  ["SMS", "sms", "Communication"],
  ["Email", "email", "Communication"],
];

/* Build a flat, always-iterable array of brands. Every entry is a
   3-tuple; no find()/spread combo that can produce `undefined`. */
const orbit: Brand[] = (() => {
  const out: Brand[] = [];
  const seen = new Set<string>();
  const push = (entry: Brand) => {
    if (!entry || !Array.isArray(entry)) return;
    const [name, slug] = entry as Brand;
    if (!name || !slug) return;
    if (seen.has(name)) return;
    seen.add(name);
    out.push([name, slug, (entry[2] as string) ?? ""]);
  };
  // source integrations that have a non-empty slug
  for (const t of integrations) {
    if (Array.isArray(t) && t.length >= 2 && t[0] && t[1]) {
      push([String(t[0]), String(t[1]), String(t[2] ?? "")]);
    }
  }
  // extra local-only brands
  for (const t of extraBrands) push(t);
  // cap at 18 so the orbit stays light and smooth over the playing video
  return out.slice(0, 18);
})();

const logosPerWave = 20;

/* deterministic pseudo-random so SSR + client match */
function rand(seed: number) {
  let t = (seed + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/* scattered — varied angle + radius so logos are spread, not a ring */
const positions: [number, number, number][] = Array.from({ length: logosPerWave }, (_, i) => {
  const angle = rand(i * 3 + 1) * Math.PI * 2;
  const radius = 150 + rand(i * 3 + 2) * 380;
  const rot = (rand(i * 3 + 3) - 0.5) * 24;
  return [Math.cos(angle) * radius, Math.sin(angle) * radius * 0.82, rot];
});

/* Prefer local SVGs (already in /public/assets/integrations) to avoid
   dozens of remote requests that jank the scroll-driven animation. */
const LOCAL_SLUGS = new Set([
  "salesforce",
  "hubspot",
  "shopify",
  "slack",
  "stripe",
  "zapier",
  "mailchimp",
  "quickbooks",
  "google-ads",
  "google-analytics",
  "instagram",
  "facebook",
  "tiktok",
  "youtube",
  "wordpress",
  "google",
  "notion",
  "figma",
  "discord",
  "cloudflare",
  "semrush",
  "zillow",
  "linktree",
  "meta",
  "google-calendar",
  "google-forms",
  "google-sheets",
  "google-tag-manager",
  "claude",
  "openai",
  "openclaw",
  "sms",
  "email",
]);
function localLogo(slug: string) {
  return LOCAL_SLUGS.has(slug) ? `/assets/integrations/${slug}.svg` : logoUrl(slug);
}

export function StudioHero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [error, setError] = useState(false);

  /* scroll-driven dispersal of the orbit cards — gated on pause like the
     working Features hero so the rAF loop stops when the user pauses. */
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!root.current) return;
      const rect = root.current.getBoundingClientRect();
      const progress = media.matches
        ? 1
        : Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - window.innerHeight)));
      root.current.style.setProperty("--flight", String(progress));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    media.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      media.removeEventListener("change", onScroll);
    };
  }, []);

  /* autoplay the hero background video muted on mount */
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    v.loop = true;
    v.play().catch(() => setError(true));
  }, []);

  function togglePause() {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  }

  return (
    <section ref={root} className={s.heroFlight} aria-label="AI Studio hero">
      <div className={s.heroStage}>
        {/* autoplaying background video */}
        <div className={s.heroVideo} aria-hidden="true">
          <video
            ref={video}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/ai-studio/studio-poster.jpg"
            aria-label="AI Studio background film"
            onError={() => setError(true)}
          >
            <source src="/ai-studio/studio-film.mp4" type="video/mp4" />
          </video>
        </div>

        {/* top bar */}
        <div className={s.heroTop}>
          <span>STUDIO ESCROW / AI STUDIO</span>
          <button onClick={togglePause} aria-pressed={paused} className={s.heroPause}>
            {paused ? <Play size={14} /> : <Pause size={14} />} {paused ? "Resume" : "Pause"}
          </button>
        </div>

        {/* orbit cards */}
        <div className={s.heroOrbit} aria-hidden="true">
          {orbit.map((entry, i) => {
            const [name, slug] = entry;
            const pos = positions[i % logosPerWave];
            return (
              <div
                key={`${name}-${i}`}
                className={s.heroOrbitCard}
                style={
                  {
                    "--x": `${pos[0]}px`,
                    "--y": `${pos[1]}px`,
                    "--r": `${pos[2]}deg`,
                    "--wave": Math.floor(i / logosPerWave),
                  } as CSSProperties
                }
              >
                <img
                  src={localLogo(slug)}
                  alt=""
                  width={36}
                  height={36}
                  decoding="async"
                  loading="lazy"
                  style={
                    slug === "openai"
                      ? { background: "var(--paper)", borderRadius: 8, padding: 5 }
                      : undefined
                  }
                />
                <ArrowUpRight size={11} />
              </div>
            );
          })}
        </div>

        {/* center hero copy */}
        <div className={s.heroCopy}>
          <span className={s.eyebrow}>Intelligence, built into your business</span>
          <h1>
            AI Studio<span>.</span>
          </h1>
          <p>
            Less busywork.
            <br />
            More possibility.
          </p>
          <a href="#explore" className={s.primary}>
            Explore AI with us <ArrowDown size={17} />
          </a>
          <span className={s.heroMicro}>Built around your business. Not the other way around.</span>
        </div>

        {/* bottom bar */}
        <div className={s.heroBottom}>
          <span>CRM · MARKETING · AI · AUTOMATION</span>
          <a href="#explore">
            Scroll to explore <ArrowDown size={16} />
          </a>
        </div>

        {error && (
          <p className={s.heroVideoError}>
            Unable to start playback.{" "}
            <a href="/ai-studio/studio-film.mp4">Open the video directly</a>.
          </p>
        )}
      </div>
    </section>
  );
}
