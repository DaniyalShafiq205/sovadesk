import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy and Meta Platform Data Handling guidelines for SovaDesk partner clinics and patients in Pakistan.",
};

export default function PrivacyPage() {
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
                Legal &amp; Meta Business Compliance
              </p>
              <h1 className="mt-2 font-heading text-2xl leading-tight text-ink sm:text-3xl">
                Privacy Policy
              </h1>
              <p className="mt-2 font-mono text-xs text-faint">
                Last Updated: January 2026 • Jurisdiction: Pakistan
              </p>
            </div>

            <div className="space-y-6 text-sm leading-relaxed text-muted">
              <section className="space-y-2">
                <h2 className="font-heading text-lg text-ink">
                  1. Overview &amp; Role as Data Processor
                </h2>
                <p>
                  {siteConfig.brandName} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
                  &ldquo;us&rdquo;) provides automated front-desk reception and
                  unified inbox software for dental, dermatology, and aesthetic
                  clinics across Pakistan. Each partner clinic acts as the Data
                  Controller of its patient inquiries, while{" "}
                  {siteConfig.brandName} operates strictly as a Data Processor on
                  the clinic&apos;s behalf.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-heading text-lg text-ink">
                  2. Information Processed via Meta APIs
                </h2>
                <p>
                  When patients message a partner clinic via WhatsApp Business
                  Cloud API, Instagram Direct, or Facebook Messenger, our
                  platform processes only the data required to answer clinic
                  inquiries and schedule appointments:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    Sender display name, phone number (WhatsApp), or social
                    handle (Instagram / Facebook).
                  </li>
                  <li>
                    Text messages and voice notes voluntarily sent to the
                    clinic&apos;s reception channel (transcribed strictly to
                    assist with appointment and fee inquiries).
                  </li>
                  <li>
                    Preferred appointment dates, doctor selection, and
                    non-diagnostic inquiry tags.
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="font-heading text-lg text-ink">
                  3. Strict Confidentiality &amp; No Third-Party Sale
                </h2>
                <p>
                  We never sell, rent, or share clinic lead lists or patient
                  phone numbers across clinics or to external advertisers. Each
                  clinic&apos;s inbox and knowledge base remain logically
                  isolated.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-heading text-lg text-ink">
                  4. Data Deletion Requests (Meta Platform Policy)
                </h2>
                <p>
                  Patients or clinic administrators may request complete deletion
                  of conversation logs or account credentials at any time by
                  emailing{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-mono font-medium text-mint underline"
                  >
                    {siteConfig.email}
                  </a>{" "}
                  with the subject line{" "}
                  <code className="rounded bg-ground px-1.5 py-0.5 font-mono text-xs text-ink">
                    Data Deletion Request
                  </code>
                  . Verified requests are processed within 7 business days.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-heading text-lg text-ink">
                  5. Contact Information
                </h2>
                <p>
                  For privacy, security, or Meta Business Verification inquiries,
                  contact{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-mono font-medium text-mint underline"
                  >
                    {siteConfig.email}
                  </a>{" "}
                  or reach our team in {siteConfig.location}.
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
