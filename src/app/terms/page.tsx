import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service, subscription billing, and clinical guardrail terms for SovaDesk partner clinics in Pakistan.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-ground pt-28 pb-16 sm:pt-32 sm:pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-mint hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Back to SovaDesk Home</span>
          </Link>

          <div className="mt-6 rounded-[18px] border border-line bg-surface p-6 sm:p-10 space-y-6">
            <div className="border-b border-line pb-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-mint">
                Service Agreement
              </p>
              <h1 className="mt-2 font-heading text-2xl leading-tight text-ink sm:text-3xl">
                Terms of Service
              </h1>
              <p className="mt-2 font-mono text-xs text-faint">
                Last Updated: January 2026 • {siteConfig.brandName} Pakistan
              </p>
            </div>

            <div className="space-y-6 text-sm leading-relaxed text-muted">
              <section className="space-y-2">
                <h2 className="font-heading text-lg text-ink">
                  1. Scope of Reception Service (Non-Medical Tool)
                </h2>
                <p>
                  {siteConfig.brandName} is strictly an administrative
                  front-desk scheduling and inquiry routing tool. It does{" "}
                  <strong>not</strong> provide medical diagnoses, treatment
                  recommendations, or pharmaceutical prescriptions. Partner
                  clinics remain solely responsible for all clinical care and
                  human follow-up on conversations flagged{" "}
                  <code className="rounded bg-raised px-1.5 py-0.5 font-mono text-xs text-ink">
                    medical_handoff
                  </code>
                  .
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-heading text-lg text-ink">
                  2. Clinic Rate Card &amp; Information Accuracy
                </h2>
                <p>
                  Partner clinics agree to provide accurate consultation fees,
                  treatment pricing, and doctor availability schedules during
                  onboarding and notify {siteConfig.brandName} promptly when fees
                  or timings change.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-heading text-lg text-ink">
                  3. 14-Day Free Pilot, PKR Billing &amp; Meta Direct Charges
                </h2>
                <p>
                  Eligible clinics receive a 14-day trial before monthly
                  subscription billing begins. Monthly subscriptions cover{" "}
                  {siteConfig.brandName} software, hosting, and unified inbox
                  access. Any Meta WhatsApp Business Platform template charges
                  (such as optional outbound 24-hour reminders or promotional
                  broadcasts) are billed directly by Meta to the clinic&apos;s
                  designated payment method at 0% markup.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-heading text-lg text-ink">
                  4. Acceptable Messaging Use
                </h2>
                <p>
                  Partner clinics agree to comply with Meta&apos;s WhatsApp
                  Business Messaging Policy and refrain from sending unsolicited
                  spam broadcasts to non-opted-in recipients.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-heading text-lg text-ink">
                  5. Contact &amp; Support
                </h2>
                <p>
                  Questions regarding these Terms may be directed to{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-mono font-medium text-mint underline"
                  >
                    {siteConfig.email}
                  </a>{" "}
                  or via WhatsApp at{" "}
                  <span className="font-mono">{siteConfig.whatsappDisplay}</span>
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
