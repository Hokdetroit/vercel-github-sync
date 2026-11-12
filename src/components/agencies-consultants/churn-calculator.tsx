import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { href } from "@/lib/routes";
import s from "./agencies-consultants.module.css";

export function ChurnCalculator() {
  const [clients, setClients] = useState(10);
  const [retainer, setRetainer] = useState(5000);
  const [churnRate, setChurnRate] = useState(15);

  const monthlyRevenue = clients * retainer;
  const lostToChurn = Math.round(monthlyRevenue * (churnRate / 100));
  const projectedSavings = Math.round(lostToChurn * 0.4);

  return (
    <section id="roi-calculator" className={s.calcSection} aria-labelledby="roi-title">
      <div className={s.calcInner}>
        <div className={s.sectionHead}>
          <div className={s.sectionEyebrow}>
            <div className={s.eyebrowLine} />
            <span>Churn Reduction Calculator</span>
            <div className={s.eyebrowLine} />
          </div>
          <h2 className={s.sectionTitle} id="roi-title">
            What is a 40% drop in churn <br />
            <em>worth to your business?</em>
          </h2>
          <p className={s.sectionSub}>
            Clients leave coaching programs when they feel disconnected. A dedicated portal and
            automated follow-ups drive a measurable drop in churn. Move the sliders to see what that
            could be worth.
          </p>
        </div>

        <div className={s.calcCard}>
          <div className={s.calcGrid}>
            <div className={s.sliderGroup}>
              <div className={s.sliderItem}>
                <div className={s.sliderHeader}>
                  <label className={s.sliderLabel} htmlFor="ac-clients">
                    Number of Clients
                  </label>
                  <span className={s.sliderValueBadge}>{clients}</span>
                </div>
                <input
                  id="ac-clients"
                  type="range"
                  min={5}
                  max={100}
                  step={1}
                  value={clients}
                  onChange={(e) => setClients(Number(e.target.value))}
                  className={s.rangeInput}
                />
              </div>

              <div className={s.sliderItem}>
                <div className={s.sliderHeader}>
                  <label className={s.sliderLabel} htmlFor="ac-retainer">
                    Average Monthly Retainer
                  </label>
                  <span className={s.sliderValueBadge}>${retainer.toLocaleString()}</span>
                </div>
                <input
                  id="ac-retainer"
                  type="range"
                  min={1000}
                  max={20000}
                  step={500}
                  value={retainer}
                  onChange={(e) => setRetainer(Number(e.target.value))}
                  className={s.rangeInput}
                />
              </div>

              <div className={s.sliderItem}>
                <div className={s.sliderHeader}>
                  <label className={s.sliderLabel} htmlFor="ac-churn">
                    Current Monthly Churn Rate
                  </label>
                  <span className={s.sliderValueBadge}>{churnRate}%</span>
                </div>
                <input
                  id="ac-churn"
                  type="range"
                  min={5}
                  max={30}
                  step={1}
                  value={churnRate}
                  onChange={(e) => setChurnRate(Number(e.target.value))}
                  className={s.rangeInput}
                />
              </div>
            </div>

            <div className={s.calcResultBox}>
              <div className={s.calcResultBoxBg} />
              <div className={s.resultContent}>
                <div className={s.resultRow}>
                  <div className={s.resultRowLabel}>Current Revenue Lost to Churn</div>
                  <div className={s.lostRevenueText}>
                    −${lostToChurn.toLocaleString()}
                    <span>/mo</span>
                  </div>
                </div>

                <div className={s.divider} />

                <div className={s.resultRow}>
                  <div className={s.resultRowLabel}>Projected Savings with Studio Escrow</div>
                  <div className={s.savingsText}>
                    ${projectedSavings.toLocaleString()}
                    <span>/mo</span>
                  </div>
                  <p className={s.savingsSub}>Added back to your bottom line every month</p>
                </div>

                <a href={href("scheduleDemo")} className={s.btnStopChurn}>
                  Stop client churn <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
