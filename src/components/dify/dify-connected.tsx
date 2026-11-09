"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  Play,
  Pause,
  RotateCcw,
  Wrench,
  HandHeart,
  Rocket,
  Users,
  Sparkles,
} from "lucide-react";
import s from "@/components/features/features.module.css";
import sys from "@/components/features/system-showcase.module.css";
import { systems, modules } from "./dify-data";

const buildIcons = [HandHeart, Rocket, Users, Wrench, Sparkles, ArrowRight];

export function DifyConnected() {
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
          <span className={s.eyebrow}>Not a stack of tools. A built workspace.</span>
          <h2>
            Your whole business.
            <br />
            <span>Built connected.</span>
          </h2>
          <p>
            We don't hand you a login and a checklist. We build your branding, website, CRM,
            connections, AI agents and workflows as one connected workspace — then hand it over
            ready to run.
          </p>
          <a className={s.primary} href="/schedule-demo">
            Scope your connected build <ArrowRight size={18} />
          </a>
        </div>
        <img
          src="/features/connected-workspace.png"
          alt="Blue glass contact hub connected to branding, website, CRM, AI and workflow modules"
          width={1536}
          height={1024}
          sizes="(max-width:760px) 100vw, 45vw"
        />
      </div>
      <div className={sys.map}>
        <div className={sys.mapHeader}>
          <span className={s.eyebrow}>What we build for you</span>
          <span>Select a part of your build</span>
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
            <Wrench size={28} />
            <strong>One build.</strong>
            <span>One connected workspace.</span>
            <small>Branded · wired · tested · handed over</small>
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
            <span className={s.eyebrow}>Watch one build come together</span>
            <h3>From first step to handed over.</h3>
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
        <div className={s.filters} aria-label="Choose a build scenario">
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
            aria-label={step === 3 ? "Restart build" : "Next build step"}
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
        Illustrative build paths, not guaranteed outcomes. Scope, integrations and availability vary
        by plan, provider and configuration. Custom builds are quoted separately.
      </p>
    </section>
  );
}
