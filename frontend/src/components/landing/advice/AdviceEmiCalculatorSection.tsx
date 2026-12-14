"use client";

import { useId, useMemo, useRef, useState } from "react";
import { Calculator } from "lucide-react";
import { calculateEmi, formatInr } from "./emi";

type FieldKey = "amount" | "rate" | "tenure";
type TenureUnit = "years" | "months";

type FieldConfig = {
  key: FieldKey;
  label: string;
  prefix?: string;
  suffix?: string;
  placeholder: string;
  inputMode: "numeric" | "decimal";
  sliderMin: number;
  sliderMax: number;
  step: number;
  formatBound: (value: number) => string;
};

const TENURE_UNITS: TenureUnit[] = ["years", "months"];
const MAX_AMOUNT_DIGITS = 11;
const MAX_RATE = 100;
const MAX_TENURE: Record<TenureUnit, number> = { years: 40, months: 480 };

const DEFAULT_VALUES: Record<FieldKey, string> = { amount: "5000000", rate: "8.5", tenure: "20" };

const sanitizeAmount = (value: string) => value.replace(/\D/g, "").slice(0, MAX_AMOUNT_DIGITS);

function sanitizeRate(value: string): string {
  const [whole = "", ...rest] = value.replace(/[^\d.]/g, "").split(".");
  const cleaned = rest.length > 0 ? `${whole}.${rest.join("").slice(0, 2)}` : whole;
  return Number(cleaned) > MAX_RATE ? String(MAX_RATE) : cleaned.slice(0, 6);
}

function sanitizeTenure(value: string, unit: TenureUnit): string {
  const digits = value.replace(/\D/g, "").slice(0, 3);
  return Number(digits) > MAX_TENURE[unit] ? String(MAX_TENURE[unit]) : digits;
}

const formatAmountInput = (value: string) =>
  value ? new Intl.NumberFormat("en-IN").format(Number(value)) : "";

function caretPositionForDigits(formatted: string, digitCount: number): number {
  if (digitCount <= 0) return 0;
  let seen = 0;
  for (let index = 0; index < formatted.length; index++) {
    if (/\d/.test(formatted[index])) seen++;
    if (seen === digitCount) return index + 1;
  }
  return formatted.length;
}

const toNumber =(value: string) => Number(value) || 0;

function buildFields(unit: TenureUnit): FieldConfig[] {
  return [
    {
      key: "amount",
      label: "Loan amount",
      prefix: "₹",
      placeholder: "e.g. 50,00,000",
      inputMode: "numeric",
      sliderMin: 100000,
      sliderMax: 50000000,
      step: 100000,
      formatBound: formatInr,
    },
    {
      key: "rate",
      label: "Interest rate (p.a.)",
      suffix: "%",
      placeholder: "e.g. 8.5",
      inputMode: "decimal",
      sliderMin: 1,
      sliderMax: 15,
      step: 0.1,
      formatBound: (value) => `${value}%`,
    },
    {
      key: "tenure",
      label: "Loan tenure",
      suffix: unit === "years" ? "yrs" : "mos",
      placeholder: unit === "years" ? "e.g. 20" : "e.g. 240",
      inputMode: "numeric",
      sliderMin: 1,
      sliderMax: unit === "years" ? 30 : 360,
      step: 1,
      formatBound: (value) => `${value} ${unit === "years" ? "yrs" : "mos"}`,
    },
  ];
}

export function AdviceEmiCalculatorSection() {
  const idPrefix = useId();
  const [values, setValues] = useState(DEFAULT_VALUES);
  const [unit, setUnit] = useState<TenureUnit>("years");
  const inputRefs = useRef<Partial<Record<FieldKey, HTMLInputElement | null>>>({});

  const fields = useMemo(() => buildFields(unit), [unit]);

  const amount = toNumber(values.amount);
  const rate = toNumber(values.rate);
  const tenure = toNumber(values.tenure);
  const tenureInYears = unit === "years" ? tenure : tenure / 12;

  const { emi, totalInterest, totalPayable } = useMemo(
    () => calculateEmi(amount, rate, tenureInYears),
    [amount, rate, tenureInYears],
  );

  const interestShare = totalPayable > 0 ? (totalInterest / totalPayable) * 100 : 0;

  const handleChange = (key: FieldKey, raw: string) => {
    const next =
      key === "amount"
        ? sanitizeAmount(raw)
        : key === "rate"
          ? sanitizeRate(raw)
          : sanitizeTenure(raw, unit);
    setValues((previous) => ({ ...previous, [key]: next }));
  };

  const handleInputChange = (key: FieldKey, input: HTMLInputElement) => {
    handleChange(key, input.value);
    if (key !== "amount") return;

    const caret = input.selectionStart ?? input.value.length;
    const digitsBeforeCaret = input.value.slice(0, caret).replace(/\D/g, "").length;
    // Re-apply the caret after React re-renders the comma-formatted value.
    requestAnimationFrame(() => {
      const element = inputRefs.current.amount;
      if (!element) return;
      const position = caretPositionForDigits(element.value, digitsBeforeCaret);
      element.setSelectionRange(position, position);
    });
  };

  const handleUnitChange =(nextUnit: TenureUnit) => {
    if (nextUnit === unit) return;
    const converted =
      nextUnit === "months"
        ? Math.min(tenure * 12, MAX_TENURE.months)
        : Math.min(Math.max(Math.round(tenure / 12), tenure > 0 ? 1 : 0), MAX_TENURE.years);
    setUnit(nextUnit);
    setValues((previous) => ({ ...previous, tenure: converted ? String(converted) : "" }));
  };

  const handleReset = () => {
    setUnit("years");
    setValues(DEFAULT_VALUES);
  };

  return (
    <section
      id="emi-calculator"
      aria-labelledby="emi-calculator-title"
      className="relative w-full scroll-mt-24 overflow-hidden bg-linear-to-b from-white via-sky-50 to-white"
    >
      <div className="mx-auto w-full max-w-360 px-3 py-10 sm:px-6 lg:px-8 lg:py-16">
        <header className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold tracking-wide text-sky-700 uppercase">
            <Calculator className="h-4 w-4" aria-hidden />
            Free tool
          </span>
          <h2
            id="emi-calculator-title"
            className="mt-4 font-heading text-2xl leading-tight font-bold text-navy-blue sm:text-3xl lg:text-4xl"
          >
            Home loan EMI calculator
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Plan your monthly budget before you shortlist. Enter your own numbers to see your EMI
            instantly.
          </p>
        </header>

        <div className="mt-10 grid gap-6 rounded-3xl bg-white p-5 shadow-xl shadow-slate-900/5 ring-1 ring-slate-200 sm:p-8 lg:grid-cols-[3fr_2fr] lg:gap-10">
          <div className="space-y-7">
            {fields.map(
              ({
                key,
                label,
                prefix,
                suffix,
                placeholder,
                inputMode,
                sliderMin,
                sliderMax,
                step,
                formatBound,
              }) => {
                const inputId = `${idPrefix}-${key}`;
                const rawValue = values[key];
                const numericValue = toNumber(rawValue);
                const max = Math.max(sliderMax, numericValue);
                const sliderValue = Math.min(Math.max(numericValue, sliderMin), max);
                const progress = ((sliderValue - sliderMin) / (max - sliderMin)) * 100;

                return (
                  <div key={key}>
                    <div className="mb-1.5 flex items-center justify-between gap-3">
                      <label htmlFor={inputId} className="text-sm font-medium text-slate-700">
                        {label}
                      </label>
                      {key === "tenure" && (
                        <div
                          role="group"
                          aria-label="Tenure unit"
                          className="flex rounded-lg bg-slate-100 p-0.5"
                        >
                          {TENURE_UNITS.map((option) => (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={unit === option}
                              onClick={() => handleUnitChange(option)}
                              className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold capitalize transition ${
                                unit === option
                                  ? "bg-white text-sky-700 shadow-sm"
                                  : "text-slate-500 hover:text-slate-700"
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 transition focus-within:border-transparent focus-within:ring-2 focus-within:ring-sky-300">
                      {prefix && <span className="text-sm font-semibold text-slate-500">{prefix}</span>}
                      <input
                        id={inputId}
                        ref={(node) => {
                          inputRefs.current[key] = node;
                        }}
                        type="text"
                        inputMode={inputMode}
                        autoComplete="off"
                        placeholder={placeholder}
                        value={key === "amount" ? formatAmountInput(rawValue) : rawValue}
                        onChange={(event) => handleInputChange(key, event.target)}
                        className="w-full min-w-0 border-0 bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
                      />
                      {suffix && <span className="text-sm font-semibold text-slate-500">{suffix}</span>}
                    </div>
                    <input
                      type="range"
                      aria-label={`${label} slider`}
                      min={sliderMin}
                      max={max}
                      step={step}
                      value={sliderValue}
                      onChange={(event) => handleChange(key, event.target.value)}
                      style={{
                        background: `linear-gradient(to right, #0ea5e9 ${progress}%, #e2e8f0 ${progress}%)`,
                      }}
                      className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full accent-sky-500"
                    />
                    <div className="mt-1 flex justify-between text-xs text-slate-400">
                      <span>{formatBound(sliderMin)}</span>
                      <span>{formatBound(max)}</span>
                    </div>
                  </div>
                );
              },
            )}

            <button
              type="button"
              onClick={handleReset}
              className="text-sm font-semibold text-sky-600 transition hover:text-sky-700"
            >
              Reset to defaults
            </button>
          </div>

          <div className="flex flex-col items-center justify-center gap-6 rounded-2xl bg-linear-to-br from-sky-50 to-white p-5 ring-1 ring-sky-100">
            <div
              className="relative h-44 w-44 rounded-full"
              style={{
                background:
                  totalPayable > 0
                    ? `conic-gradient(#f59e0b ${interestShare}%, #0ea5e9 0)`
                    : "#e2e8f0",
              }}
              role="img"
              aria-label={`Interest is ${interestShare.toFixed(0)}% of the total payable amount`}
            >
              <div className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-white text-center shadow-inner">
                <span className="text-xs text-slate-500">Monthly EMI</span>
                <span className="text-xl font-bold text-navy-blue">{formatInr(emi)}</span>
              </div>
            </div>

            <dl className="w-full space-y-2 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-500" aria-hidden />
                  Principal
                </dt>
                <dd className="font-semibold text-navy-blue">{formatInr(amount)}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500" aria-hidden />
                  Total interest
                </dt>
                <dd className="font-semibold text-navy-blue">{formatInr(totalInterest)}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-sky-100 pt-2">
                <dt className="text-slate-600">Total payable</dt>
                <dd className="font-bold text-navy-blue">{formatInr(totalPayable)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
