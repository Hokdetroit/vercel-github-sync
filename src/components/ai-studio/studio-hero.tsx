"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Pause, Play } from "lucide-react";
import s from "./studio.module.css";

export function StudioHero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [error, setError] = useState(false);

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
