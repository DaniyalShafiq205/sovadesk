"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig, formatPKR } from "@/config/site";

function useTween(target: number, ms = 450) {
  const [v, setV] = useState(target);
  const from = React.useRef(target);
  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const p = reduce ? 1 : Math.min(1, (t - start) / ms);
      const e = 1 - Math.pow(1 - p, 3);
      const cur = a + (target - a) * e;
      from.current = cur;
      setV(cur);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return Math.round(v);
}

const TREATMENT_PRESETS = [
  { label: "Scaling / polishing", value: 6000 },
  { label: "HydraFacial / peel", value: 15000 },
  { label: "Laser package", value: 28000 },
  { label: "Implant / aligners", value: 65000 },
];

export function RoiCalculatorSection() {
  const [inquiries, setInquiries] = useState<number>(
    siteConfig.roiDefaults.monthlyInquiries
  );
  const [treatmentValue, setTreatmentValue] = useState<number>(
    siteConfig.roiDefaults.avgTreatmentPKR
  );
  const [missedPercent, setMissedPercent] = useState<number>(
    siteConfig.roiDefaults.missedPercent
  );

  const missedInquiriesCount = Math.round(inquiries * (missedPercent / 100));
  const conversionRate = siteConfig.roiDefaults.conservativeConversionRate;
  // Whole patients, so every ledger row below adds up exactly.
  const recoveredPatients = Math.round(missedInquiriesCount * conversionRate);
  const monthlyRevenue = recoveredPatients * treatmentValue;
  const pilotPrice = siteConfig.roiDefaults.pilotMonthlyPKR;
  const net = monthlyRevenue - pilotPrice;
  const patientsToCoverPilot = Math.ceil(pilotPrice / treatmentValue);
  const shownRevenue = useTween(monthlyRevenue);
  const resultSentence = `Estimated recovered revenue: PKR ${formatPKR(monthlyRevenue)} a month from ${recoveredPatients} ${recoveredPatients === 1 ? "patient" : "patients"}. After the PKR ${formatPKR(pilotPrice)} Pilot plan price, that is ${net >= 0 ? "PKR " + formatPKR(net) + " ahead" : "PKR " + formatPKR(-net) + " short of break-even"}.`;

  // Announce the result once the sliders stop moving, not on every step.
  const [announcement, setAnnouncement] = useState("");
  React.useEffect(() => {
    const id = setTimeout(() => setAnnouncement(resultSentence), 800);
    return () => clearTimeout(id);
  }, [resultSentence]);

  const inquiriesFill = ((inquiries - 50) / (1000 - 50)) * 100;
  const valueFill = ((treatmentValue - 3000) / (80000 - 3000)) * 100;
  const missedFill = ((missedPercent - 10) / (60 - 10)) * 100;

  return (
    <section
      id="roi-calculator"
      className="relative scroll-mt-24 overflow-hidden bg-surface py-20 sm:py-28 text-ink border-b border-line"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <h2 className="font-heading text-[1.6rem] font-medium leading-[1.2] text-ink sm:text-3xl lg:text-[2.3rem]">
            How much revenue do late replies{" "}
            <span className="text-mint">cost your clinic?</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted">
            Move the sliders to match your monthly WhatsApp and Instagram ad
            volume. This is an estimate that assumes only{" "}
            <span className="font-mono font-bold text-ink">
              {Math.round(conversionRate * 100)}%
            </span>{" "}
            of missed inquiries would have booked.
          </p>
        </div>

        {/* Split Interactive Grid */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left side: sliders */}
          <div className="lg:col-span-7 rounded-[18px] border border-line bg-ground p-6 sm:p-9 space-y-9">
            {/* Slider 1 */}
            <div>
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="slider-inquiries"
                  className="text-sm sm:text-base font-semibold text-ink"
                >
                  Monthly WhatsApp and Instagram ad inquiries
                </label>
                <span className="rounded-lg border border-line-strong bg-raised px-3.5 py-1 font-mono text-sm font-semibold text-ink">
                  {formatPKR(inquiries)} leads/mo
                </span>
              </div>
              <input
                id="slider-inquiries"
                type="range"
                min={50}
                max={1000}
                step={10}
                value={inquiries}
                onChange={(e) => setInquiries(Number(e.target.value))}
                aria-valuetext={`${formatPKR(inquiries)} inquiries per month`}
                style={{
                  background: `linear-gradient(to right, #6C47FF ${inquiriesFill}%, #3D3678 ${inquiriesFill}%)`,
                }}
                className="clinical-slider-dark mt-6 w-full"
              />
              <div className="mt-2 flex justify-between font-mono text-xs text-faint">
                <span>50 / mo</span>
                <span>500 / mo</span>
                <span>1,000 / mo</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div className="border-t border-line pt-7">
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="slider-treatment"
                  className="text-sm sm:text-base font-semibold text-ink"
                >
                  Average treatment value (PKR)
                </label>
                <span className="rounded-lg border border-line-strong bg-raised px-3.5 py-1 font-mono text-sm font-semibold text-ink">
                  PKR {formatPKR(treatmentValue)}
                </span>
              </div>

              {/* Procedure Quick Presets */}
              <div className="mt-3.5 flex flex-wrap gap-2.5">
                {TREATMENT_PRESETS.map((preset) => {
                  const active = treatmentValue === preset.value;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setTreatmentValue(preset.value)}
                      className={`min-h-[44px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "border-signal bg-signal text-white"
                          : "border-line-strong bg-raised text-muted hover:border-ink hover:text-white"
                      }`}
                    >
                      {preset.label} ({formatPKR(preset.value)})
                    </button>
                  );
                })}
              </div>

              <input
                id="slider-treatment"
                type="range"
                min={3000}
                max={80000}
                step={1000}
                value={treatmentValue}
                onChange={(e) => setTreatmentValue(Number(e.target.value))}
                aria-valuetext={`PKR ${formatPKR(treatmentValue)} per treatment`}
                style={{
                  background: `linear-gradient(to right, #6C47FF ${valueFill}%, #3D3678 ${valueFill}%)`,
                }}
                className="clinical-slider-dark mt-6 w-full"
              />
              <div className="mt-2 flex justify-between font-mono text-xs text-faint">
                <span>PKR 3,000</span>
                <span>PKR 40,000</span>
                <span>PKR 80,000</span>
              </div>
            </div>

            {/* Slider 3 */}
            <div className="border-t border-line pt-7">
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="slider-missed"
                  className="text-sm sm:text-base font-semibold text-ink"
                >
                  Inquiries missed after hours or answered late
                </label>
                <span className="rounded-lg border border-line-strong bg-raised px-3.5 py-1 font-mono text-sm font-semibold text-ink">
                  {missedPercent}% ({missedInquiriesCount} leads)
                </span>
              </div>
              <input
                id="slider-missed"
                type="range"
                min={10}
                max={60}
                step={1}
                value={missedPercent}
                onChange={(e) => setMissedPercent(Number(e.target.value))}
                aria-valuetext={`${missedPercent} percent, about ${missedInquiriesCount} inquiries per month`}
                style={{
                  background: `linear-gradient(to right, #6C47FF ${missedFill}%, #3D3678 ${missedFill}%)`,
                }}
                className="clinical-slider-dark mt-6 w-full"
              />
              <div className="mt-2 flex justify-between font-mono text-xs text-faint">
                <span>10%<span className="hidden sm:inline"> (fast desk)</span></span>
                <span>25%<span className="hidden sm:inline"> (default estimate)</span></span>
                <span>60%<span className="hidden sm:inline"> (heavy night ads)</span></span>
              </div>
            </div>
          </div>

          {/* Right side: ledger */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-[18px] border border-line-strong bg-[linear-gradient(180deg,#1C1552_0%,#17133A_70%)] p-6 text-ink sm:p-9">
            <div>
              <h3 className="font-heading text-lg font-medium">
                Your monthly ledger
              </h3>
              <p className="mt-1 text-sm text-muted">
                An estimate that moves with the sliders. Not a promise.
              </p>

              <p className="sr-only" aria-live="polite">
                {announcement}
              </p>

              <dl className="mt-6 border-t border-line">
                {[
                  ["Missed inquiries", `${formatPKR(missedInquiriesCount)}`],
                  [
                    `Recovered patients (at ${Math.round(conversionRate * 100)}%)`,
                    `${formatPKR(recoveredPatients)}`,
                  ],
                  ["Estimated revenue", `PKR ${formatPKR(shownRevenue)}`],
                  ["Pilot plan price", `− PKR ${formatPKR(pilotPrice)}`],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-4 border-b border-line py-3"
                  >
                    <dt className="text-sm text-muted">{label}</dt>
                    <dd className="font-mono text-sm font-semibold tabular-nums">
                      {value}
                    </dd>
                  </div>
                ))}
                <div className="flex items-baseline justify-between gap-4 border-b-2 border-line-strong py-4">
                  <dt className="text-sm font-semibold">Net per month</dt>
                  <dd
                    className={`font-heading text-lg sm:text-xl font-medium tabular-nums ${
                      net >= 0 ? "text-mint" : "text-red-600"
                    }`}
                  >
                    {net >= 0 ? "" : "− "}PKR {formatPKR(Math.abs(net))}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {net >= 0
                  ? `At PKR ${formatPKR(treatmentValue)} per treatment, ${patientsToCoverPilot} recovered ${patientsToCoverPilot === 1 ? "patient covers" : "patients cover"} the Pilot plan for the month.`
                  : `Below break-even at these settings. You would need about ${patientsToCoverPilot} recovered ${patientsToCoverPilot === 1 ? "patient" : "patients"} a month at PKR ${formatPKR(treatmentValue)} to cover the Pilot plan.`}
              </p>
            </div>

            {/* Bottom CTA */}
            <div className="mt-8 space-y-2.5">
              <Link
                href="/#pilot-form"
                className="btn-emerald-glow inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-4 text-sm font-semibold"
              >
                <span>Start the free pilot</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
              </Link>
              <p className="text-center font-mono text-xs text-muted">
                PKR 0 setup · 14-day free trial
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
