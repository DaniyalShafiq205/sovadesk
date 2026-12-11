"use client";

import React from "react";
import Link from "next/link";
import { Check, ShieldCheck, ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export const PLAN_STORAGE_KEY = "sovadesk-plan";
export const PLAN_EVENT = "sovadesk:plan";

function choosePlan(plan: "pilot" | "growth") {
  try {
    sessionStorage.setItem(PLAN_STORAGE_KEY, plan);
  } catch {
    /* storage unavailable: the form defaults to the pilot */
  }
  window.dispatchEvent(new CustomEvent(PLAN_EVENT, { detail: plan }));
}

export function PricingSection() {
  const { pilot, growth, enterprise, metaPricingNote } = siteConfig.pricing;

  return (
    <section
      id="pricing"
      className="relative scroll-mt-24 border-b border-line bg-ground py-20 sm:py-28 overflow-hidden"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-[1.6rem] font-medium leading-[1.2] text-ink sm:text-3xl lg:text-[2.3rem]">
            Simple monthly plans in PKR,{" "}
            <span className="text-mint">with no markup on Meta&apos;s fees.</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted">
            The 14-day pilot has no fee. Try SovaDesk on your live clinic
            inquiries before you pay for a plan.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:items-stretch">
          {/* Card 1: Pilot */}
          <div className="relative flex flex-col justify-between rounded-[18px] border border-signal p-7 sm:p-8 text-ink shadow-[0_0_70px_-24px_rgba(108,71,255,0.55)] bg-[linear-gradient(180deg,#1C1552_0%,#100D26_75%)]">
            <div>
              <h3 className="font-heading text-lg font-medium text-ink">
                {pilot.name}
              </h3>

              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="font-mono text-sm font-semibold text-muted">
                  PKR
                </span>
                <span className="font-heading text-[2rem] sm:text-[2.4rem] lg:text-[2.6rem] font-medium leading-none tracking-tight text-ink">
                  {pilot.pricePKR}
                </span>
                <span className="font-mono text-sm text-muted">
                  {pilot.period}
                </span>
              </div>

              <p className="mt-3 rounded-lg border border-line-strong px-3.5 py-2 font-mono text-xs font-semibold text-ink">
                {pilot.setupNote}
              </p>

              <p className="mt-3.5 text-sm leading-relaxed text-muted">
                {pilot.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-line pt-5 text-sm text-ink">
                {pilot.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-mint"
                      strokeWidth={2.6}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Link
                href="/#pilot-form"
                onClick={() => choosePlan("pilot")}
                className="btn-emerald-glow inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-semibold"
              >
                <span>{pilot.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
              </Link>
            </div>
          </div>

          {/* Card 2: Growth */}
          <div className="card-elevated-light lift flex flex-col justify-between rounded-[18px] p-7 sm:p-8">
            <div>
              <h3 className="font-heading text-lg font-medium text-ink">
                {growth.name}
              </h3>

              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="font-mono text-sm font-semibold text-muted">
                  PKR
                </span>
                <span className="font-heading text-[2rem] sm:text-[2.4rem] lg:text-[2.6rem] font-medium leading-none tracking-tight text-ink">
                  {growth.pricePKR}
                </span>
                <span className="font-mono text-sm text-muted">
                  {growth.period}
                </span>
              </div>

              <p className="mt-3 rounded-lg border border-line-strong px-3.5 py-2 font-mono text-xs font-semibold text-ink">
                {growth.setupNote}
              </p>

              <p className="mt-3.5 text-sm leading-relaxed text-muted">
                {growth.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-line pt-5 text-sm text-ink">
                {growth.features.map((feat, idx) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-mint"
                      strokeWidth={2.6}
                    />
                    <span className={idx === 0 ? "font-semibold" : ""}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Link
                href="/#pilot-form"
                onClick={() => choosePlan("growth")}
                className="inline-flex w-full items-center justify-center rounded-lg border border-line-strong bg-raised px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                {growth.ctaLabel}
              </Link>
            </div>
          </div>

          {/* Card 3: Multi-branch */}
          <div className="card-elevated-light lift flex flex-col justify-between rounded-[18px] p-7 sm:p-8">
            <div>
              <h3 className="font-heading text-lg font-medium text-ink">
                {enterprise.name}
              </h3>

              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="font-heading text-[2rem] sm:text-[2.4rem] lg:text-[2.6rem] font-medium leading-none tracking-tight text-ink">
                  {enterprise.pricePKR}
                </span>
              </div>

              <p className="mt-3 rounded-lg border border-line-strong px-3.5 py-2 font-mono text-xs font-semibold text-ink">
                {enterprise.setupNote}
              </p>

              <p className="mt-3.5 text-sm leading-relaxed text-muted">
                {enterprise.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-line pt-5 text-sm text-ink">
                {enterprise.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-mint"
                      strokeWidth={2.6}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <a
                href={getWhatsAppUrl(
                  "Assalam-o-Alaikum, we operate multiple clinic branches and want to discuss a Multi-Branch SovaDesk setup."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-lg border border-line-strong bg-raised px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                {enterprise.ctaLabel}
              </a>
            </div>
          </div>
        </div>

        {/* What is included / what Meta bills */}
        <div className="mt-10 card-elevated-light rounded-[18px] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink">
            <ShieldCheck className="h-4 w-4 text-mint" strokeWidth={2.2} />
            <span>What&apos;s included, and what Meta bills you directly</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-raised p-5">
              <h4 className="text-sm font-bold text-ink">
                Included in your SovaDesk subscription
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                The software, cloud hosting, Roman Urdu voice and text
                handling, a shared staff inbox (within your plan&apos;s staff
                limit), medical-question handoff to your staff, and{" "}
                <strong className="text-ink">done-for-you setup</strong>.
                The 14-day pilot itself has no fee.
              </p>
            </div>

            <div className="rounded-xl border border-line bg-raised p-5">
              <h4 className="text-sm font-bold text-ink">
                Paid to Meta at cost, with no markup from us
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Meta charges for some WhatsApp message types and bills those
                fees directly to your clinic&apos;s card. We add nothing on top.
                Rates change, so check Meta&apos;s own page for the current
                figures.
              </p>
              <a
                href={metaPricingNote.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink underline underline-offset-4 decoration-line-strong hover:decoration-ink"
              >
                {metaPricingNote.label}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
