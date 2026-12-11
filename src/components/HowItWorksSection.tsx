import React from "react";
import {
  Smartphone,
  FileSpreadsheet,
  Inbox,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 border-b border-slate-200/80 bg-surface py-20 sm:py-28 overflow-hidden"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-heading text-[1.6rem] leading-[1.15] text-ink sm:text-3xl lg:text-[2.2rem]">
              Set up in about 24 hours, with your current number left alone.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-600">
            No dashboard training or IT staff needed. Send your rate card on
            WhatsApp and we set everything up and test it for you.
          </p>
        </div>

        {/* 3 Architectural Visual Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Step 01 */}
          <div className="card-elevated-light lift flex flex-col justify-between rounded-[18px] p-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-raised text-mint">
                    <Smartphone className="w-4 h-4" strokeWidth={2} />
                  </span>
                  <span className="font-mono text-xs font-medium  text-faint">
                    Step 01
                  </span>
                </span>
              </div>

              <h3 className="mt-5 font-heading text-[1.1rem] leading-snug sm:text-[1.2rem] font-medium text-ink">
                A separate number for ad enquiries
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Your existing clinic WhatsApp stays untouched. We connect a
                separate number for ad and booking enquiries, plus your
                Instagram and Facebook messages.
              </p>
            </div>

            {/* Embedded Hardware/Routing Mini-Visual */}
            <div className="mt-6 space-y-2 rounded-2xl border border-line bg-raised p-3.5 font-mono text-xs">
              <div className="flex items-center justify-between rounded-xl bg-surface px-3 py-2 border border-line">
                <span className="text-slate-600">Current clinic number</span>
                <span className="font-semibold text-slate-900">
                  Untouched
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-3 py-2 text-ink">
                <span className="text-slate-300">Ad number + Instagram + Facebook</span>
                <span className="whitespace-nowrap font-semibold text-mint">
                  ● Live
                </span>
              </div>
            </div>
          </div>

          {/* Step 02 */}
          <div className="card-elevated-light lift flex flex-col justify-between rounded-[18px] p-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-raised text-mint">
                    <FileSpreadsheet className="w-4 h-4" strokeWidth={2} />
                  </span>
                  <span className="font-mono text-xs font-medium  text-faint">
                    Step 02
                  </span>
                </span>
              </div>

              <h3 className="mt-5 font-heading text-[1.1rem] leading-snug sm:text-[1.2rem] font-medium text-ink">
                Set up from your rate card
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Send us your treatment fees, doctor timings, and FAQs. Our team
                sets up Roman Urdu wording, your prices, and strict
                rules for medical questions.
              </p>
            </div>

            {/* Embedded Rate Card Sync Mini-Visual */}
            <div className="mt-6 space-y-2 rounded-2xl border border-line bg-raised p-3.5 text-xs">
              <div className="flex items-center justify-between rounded-xl bg-surface px-3 py-2 border border-line font-mono text-xs">
                <span className="text-slate-700">HydraFacial / Scaling</span>
                <span className="font-bold text-emerald-800">Your PKR fees</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-surface px-3 py-2 border border-line font-mono text-xs">
                <span className="text-slate-700">Roman Urdu Voice Notes</span>
                <span className="inline-flex items-center gap-1 font-bold text-emerald-800">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Enabled
                </span>
              </div>
            </div>
          </div>

          {/* Step 03 */}
          <div className="card-elevated-light lift flex flex-col justify-between rounded-[18px] p-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-raised text-mint">
                    <Inbox className="w-4 h-4" strokeWidth={2} />
                  </span>
                  <span className="font-mono text-xs font-medium  text-faint">
                    Step 03
                  </span>
                </span>
              </div>

              <h3 className="mt-5 font-heading text-[1.1rem] leading-snug sm:text-[1.2rem] font-medium text-ink">
                One inbox, quiet handoff
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Your receptionists only handle conversations marked{" "}
                <strong className="text-ink">Needs staff</strong> or{" "}
                <strong className="text-ink">
                  Medical: passed to staff
                </strong>
                . Routine questions are answered for you.
              </p>
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-4 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-mint"
                  strokeWidth={2}
                />
                <span>Fee and location questions: handled automatically.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-fuchsia-200"
                  strokeWidth={2}
                />
                <span>Medical questions: the bot stops and your staff take over.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
