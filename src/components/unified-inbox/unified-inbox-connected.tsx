"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  Play,
  Pause,
  RotateCcw,
  Inbox,
  Route,
  ShieldCheck,
  Workflow,
  Sparkles,
  Users,
} from "lucide-react";
import s from "@/components/features/features.module.css";
import sys from "@/components/features/system-showcase.module.css";
import { systems, modules } from "./unified-inbox-data";

const buildIcons = [Inbox, Route, ShieldCheck, Workflow, Sparkles, Users];

export function UnifiedInboxConnected() {
  const [scenario, setScenario] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [module, setModule] = useState(0);
  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      if (step === 3) setPlaying(false);
      else setStep(step + 1);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [playing, step]);
  const flow = systems[scenario];
  return (
    <section id="connected" className={`${s.connected} ${sys.section}`}>
      <div className={sys.intro}>
        <div>
          <span className={s.eyebrow}>Not a stack of inboxes. One workspace.</span>
          <h2>
            Every channel.
            <br />
            <span>One record.</span>
          </h2>
          <p>
            We don't hand you five logins and a routing spreadsheet. We connect your channels, match
            every message to a contact, set up AI triage and routing, and hand over one inbox your
            whole team can work from.
          </p>
          <a className={s.primary} href="/schedule-demo">
            Scope my unified inbox <ArrowRight size={18} />
          </a>
        </div>
        <img
          src="/features/connected-workspace.png"
          alt="Unified inbox with SMS, email, social and webchat channels converging on one contact record"
          width={1536}
          height={1024}
          sizes="(max-width:760px) 100vw, 45vw"
        />
      </div>
      <div className={sys.map}>
        <div className={sys.mapHeader}>
          <span className={s.eyebrow}>What we build for you</span>
          <span>Select a part of your inbox</span>
        </div>
        <div className={sys.mapLayout}>
          <div className={sys.moduleColumn}>
            {modules.slice(0, 3).map((m, i) => {
              const Icon = buildIcons[i]!;
              return (
                <button
                  key={m.name}
                  aria-pressed={module === i}
                  aria-controls="module-explanation"
                  onClick={() => setModule(i)}
                >
                  <Icon size={21} />
                  <span>{m.name}</span>
                  <ArrowRight size={16} />
                </button>
              );
            })}
          </div>
          <div className={sys.hub}>
            <Inbox size={28} />
            <strong>One inbox.</strong>
            <span>Every channel. One record.</span>
            <small>Connected · routed · triaged · reviewed</small>
          </div>
          <div className={sys.moduleColumn}>
            {modules.slice(3).map((m, i) => {
              const Icon = buildIcons[i + 3]!;
              return (
                <button
                  key={m.name}
                  aria-pressed={module === i + 3}
                  aria-controls="module-explanation"
                  onClick={() => setModule(i + 3)}
                >
                  <Icon size={21} />
                  <span>{m.name}</span>
                  <ArrowRight size={16} />
                </button>
              );
            })}
          </div>
        </div>
        <div id="module-explanation" className={sys.moduleExplanation} aria-live="polite">
          <strong>{modules[module].name}</strong>
          <p>{modules[module].body}</p>
        </div>
      </div>
      <div className={sys.walkthrough}>
        <div className={sys.flowHeading}>
          <div>
            <span className={s.eyebrow}>Watch one conversation flow through</span>
            <h3>From first message to handled.</h3>
          </div>
          <button
            className={sys.play}
            onClick={() => {
              if (playing) {
                setPlaying(false);
                return;
              }
              if (step === 3) setStep(0);
              if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                setStep((value) => (value + 1) % 4);
                return;
              }
              setPlaying(true);
            }}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
            <span>{playing ? "Pause walkthrough" : "Play walkthrough"}</span>
          </button>
        </div>
        <div className={s.filters} aria-label="Choose an inbox scenario">
          {systems.map((item, i) => (
            <button
              key={item.name}
              aria-pressed={scenario === i}
              onClick={() => {
                setScenario(i);
                setStep(0);
                setPlaying(false);
              }}
            >
              {item.name}
            </button>
          ))}
        </div>
        <ol className={sys.flowNodes}>
          {flow.steps.map(([title], i) => (
            <li key={title}>
              <button
                aria-current={step === i ? "step" : undefined}
                onClick={() => {
                  setStep(i);
                  setPlaying(false);
                }}
                data-complete={i < step}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                <strong>{title}</strong>
              </button>
              {i < 3 && <ArrowRight className={sys.connector} size={20} aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <div className={sys.stepDetail} aria-live="polite">
          <span className={sys.stepCount}>STEP {step + 1} OF 4</span>
          <div>
            <h4>{flow.steps[step][0]}</h4>
            <p>{flow.steps[step][1]}</p>
          </div>
          <button
            aria-label={step === 3 ? "Restart flow" : "Next step"}
            onClick={() => {
              setPlaying(false);
              setStep((step + 1) % 4);
            }}
          >
            {step === 3 ? <RotateCcw size={20} /> : <ArrowRight size={20} />}
          </button>
        </div>
        <p className={sys.outcome}>
          <ArrowDown size={18} />
          {flow.result}
        </p>
      </div>
      <p className={s.note}>
        Illustrative inbox flows, not guaranteed outcomes. Channels, AI capabilities, consent and
        availability vary by plan, provider and region. <a href="/pricing">See pricing →</a>
      </p>
    </section>
  );
}
