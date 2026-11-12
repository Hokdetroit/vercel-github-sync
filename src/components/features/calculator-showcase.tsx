import { useState } from "react";
import s from "./features.module.css";

const FIELDS = [
  {
    id: "toolsCost",
    label: "Monthly cost of your current tools",
    prefix: "$",
    hint: "Add up every subscription you would replace.",
  },
  {
    id: "hours",
    label: "Hours per week spent switching between tools",
    hint: "Across your whole team.",
  },
  { id: "hourlyRate", label: "Hourly cost of that time", prefix: "$" },
  {
    id: "planCost",
    label: "Monthly Studio Escrow cost you are considering",
    prefix: "$",
    hint: "Use the figure from your quote, including usage.",
  },
] as const;

type FieldId = (typeof FIELDS)[number]["id"];

const WEEKS_PER_MONTH = 52 / 12;
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function parse(value: string): number | null {
  if (value.trim() === "") return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function CalculatorShowcase() {
  const [values, setValues] = useState<Record<FieldId, string>>({
    toolsCost: "",
    hours: "",
    hourlyRate: "",
    planCost: "",
  });

  const toolsCost = parse(values.toolsCost);
  const hours = parse(values.hours);
  const hourlyRate = parse(values.hourlyRate);
  const planCost = parse(values.planCost);

  const timeCost =
    hours !== null && hourlyRate !== null ? hours * hourlyRate * WEEKS_PER_MONTH : null;
  const currentTotal = toolsCost !== null ? toolsCost + (timeCost ?? 0) : null;
  const difference = currentTotal !== null && planCost !== null ? currentTotal - planCost : null;

  const show = (n: number | null) => (n === null ? "—" : currency.format(n));

  return (
    <section className={s.calcSection} id="calculator">
      <div className={s.sectionIntro}>
        <div>
          <span className={s.eyebrow}>Your figures</span>
          <h2>
            What are you
            <br />
            <span>spending today?</span>
          </h2>
        </div>
        <p>
          Enter your own numbers. We'll compare what you spend on separate tools with a connected
          platform.
        </p>
      </div>
      <div className={s.calcGrid}>
        <form
          className={s.calcForm}
          aria-labelledby="calc-inputs"
          onSubmit={(e) => e.preventDefault()}
        >
          <h3 id="calc-inputs">Your figures</h3>
          {FIELDS.map((field) => (
            <div key={field.id} className={s.calcField}>
              <label className={s.calcLabel} htmlFor={`calc-${field.id}`}>
                {field.label}
              </label>
              <div className={s.calcInputWrap}>
                {"prefix" in field ? <span aria-hidden="true">{field.prefix}</span> : null}
                <input
                  className={`${s.calcInput} ${"prefix" in field ? s.calcPrefixed : ""}`}
                  id={`calc-${field.id}`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  value={values[field.id]}
                  onChange={(e) => setValues((v) => ({ ...v, [field.id]: e.target.value }))}
                  aria-describedby={"hint" in field ? `calc-${field.id}-hint` : undefined}
                />
              </div>
              {"hint" in field ? (
                <span className={s.calcHint} id={`calc-${field.id}-hint`}>
                  {field.hint}
                </span>
              ) : null}
            </div>
          ))}
        </form>

        <section className={s.calcResults} aria-labelledby="calc-results" aria-live="polite">
          <h3 id="calc-results">Your estimate</h3>
          <ul className={s.calcResultList}>
            <li>
              <span>Current tools per month</span>
              <span className={s.calcResultValue}>{show(toolsCost)}</span>
            </li>
            <li>
              <span>Time spent switching per month</span>
              <span className={s.calcResultValue}>{show(timeCost)}</span>
            </li>
            <li>
              <span>Studio Escrow per month</span>
              <span className={s.calcResultValue}>{show(planCost)}</span>
            </li>
            <li className={s.calcResultTotal}>
              <span>Estimated monthly difference</span>
              <span className={s.calcResultValue}>{show(difference)}</span>
            </li>
          </ul>
          <p className={s.calcNote}>
            <strong>Estimates only.</strong> Based on the figures you enter.
          </p>
        </section>
      </div>
    </section>
  );
}
