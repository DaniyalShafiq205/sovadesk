import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LiveClinicSimulator } from "@/components/LiveClinicSimulator";
import { WhatsAppIcon } from "@/components/ChannelIcons";
import { getWhatsAppUrl } from "@/config/site";

const TRUST_ITEMS = [
  "No markup on Meta's WhatsApp fees",
  "Built to understand Roman Urdu voice notes",
  "Medical questions go straight to your staff",
];

export function HeroSection() {
  return (
    <section
      data-no-reveal
      className="relative overflow-hidden bg-ground pt-24 pb-12 sm:pt-36 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[620px] w-[620px] rounded-full opacity-70 sm:right-[2%]"
        style={{ background: "radial-gradient(closest-side, rgba(108,71,255,0.2), rgba(108,71,255,0) 70%)" }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p
              className="hero-in text-xs font-semibold uppercase tracking-[0.14em] text-mint"
              style={{ "--d": "0ms" } as React.CSSProperties}
            >
              Built for dental &amp; aesthetic clinics in Pakistan
            </p>

            <h1
              className="hero-in mt-6 text-[1.9rem] leading-[1.12] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.2rem]"
              style={{ "--d": "120ms" } as React.CSSProperties}
            >
              Stop losing paid&#8209;ad patients at{" "}
              <span className="text-mint">10&nbsp;PM.</span>
            </h1>

            <p
              className="hero-in mt-7 max-w-xl text-[1.08rem] leading-relaxed text-muted sm:text-lg"
              style={{ "--d": "260ms" } as React.CSSProperties}
            >
              SovaDesk usually answers every WhatsApp, Instagram and Facebook enquiry
              in about five seconds, voice notes in Roman Urdu included. It
              offers open slots, and quietly hands anything medical to your staff.
            </p>

            <div
              className="hero-in mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
              style={{ "--d": "380ms" } as React.CSSProperties}
            >
              <Link
                href="/#pilot-form"
                className="btn-emerald-glow inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-[15px] font-semibold"
              >
                <span>Start the free pilot</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </Link>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-line-strong px-5 py-3.5 text-[15px] font-medium text-ink transition-colors hover:border-line hover:bg-surface hover:text-ink"
              >
                <WhatsAppIcon className="h-4 w-4 text-mint" />
                <span>Try the live demo on WhatsApp</span>
              </a>
            </div>

            <ul
              className="hero-in mt-8 grid grid-cols-1 gap-y-2.5"
              style={{ "--d": "600ms" } as React.CSSProperties}
            >
              {TRUST_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-muted"
                >
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="hero-in lg:col-span-5"
            style={{ "--d": "300ms" } as React.CSSProperties}
          >
            <LiveClinicSimulator />
          </div>
        </div>
      </div>
    </section>
  );
}
