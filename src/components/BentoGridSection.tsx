import React from "react";
import Image from "next/image";
import {
  Mic,
  ShieldCheck,
  Layers,
  ClipboardCheck,
  PauseCircle,
  CheckCircle2,
} from "lucide-react";
import {
  WhatsAppIcon,
  InstagramIcon,
  FacebookIcon,
} from "@/components/ChannelIcons";

const MINI_BARS = [
  38, 72, 52, 92, 64, 44, 88, 96, 60, 48, 80, 66, 42, 76, 54, 38,
];

export function BentoGridSection() {
  return (
    <section className="border-b border-slate-200/80 bg-ground py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <h2 className="font-heading text-[1.6rem] leading-[1.15] text-ink sm:text-3xl lg:text-[2.2rem]">
            Safe medical replies, and one screen for your front desk.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Generic shop chatbots break when a patient speaks Roman Urdu
            or mentions tooth bleeding. SovaDesk is built for dental and aesthetic clinic workflows.
          </p>
        </div>

        {/* Feature grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1 (7 Cols): Unified inbox ledger example */}
          <div className="lg:col-span-7 card-elevated-light lift flex flex-col gap-8 rounded-[18px] p-6 sm:p-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-800">
                <Layers className="w-3.5 h-3.5" strokeWidth={2} />
                <span>One inbox for staff</span>
              </div>
              <h3 className="mt-4 font-heading text-[1.1rem] leading-snug sm:text-[1.25rem] font-medium text-ink">
                WhatsApp, Instagram and Facebook on one screen
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Stop juggling three phones at the front desk. Routine fee and
                location chats are handled automatically; your receptionist only
                works the short{" "}
                <strong className="text-ink">Needs staff</strong> list.
              </p>
            </div>

            {/* Ledger-style inbox example */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface">
              <p className="border-b border-line bg-surface px-4 py-2 text-xs text-slate-700">
                Example screen, sample data
              </p>
              <table className="w-full border-collapse text-left text-xs">
                <caption className="sr-only">
                  Example inbox with sample patients across WhatsApp, Instagram
                  and Facebook
                </caption>
                <thead>
                  <tr className="border-b border-line text-slate-700">
                    <th scope="col" className="px-4 py-2.5 font-semibold">
                      Time
                    </th>
                    <th scope="col" className="px-2 py-2.5 font-semibold">
                      Patient (example)
                    </th>
                    <th
                      scope="col"
                      className="hidden px-2 py-2.5 font-semibold sm:table-cell"
                    >
                      Request
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-ink">
                  <tr>
                    <td className="whitespace-nowrap px-4 py-3 font-mono tabular-nums text-slate-700">
                      10:26 PM
                    </td>
                    <td className="px-2 py-3">
                      <span className="flex items-center gap-1.5 font-semibold">
                        <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-mint" />
                        Bilal M.
                      </span>
                      <span className="mt-0.5 block text-slate-700 sm:hidden">
                        Tooth pain and bleeding
                      </span>
                    </td>
                    <td className="hidden px-2 py-3 sm:table-cell">
                      Tooth pain and bleeding
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-block rounded-md border border-fuchsia-200 bg-fuchsia-950/60 px-2 py-0.5 font-semibold text-fuchsia-200">
                        Medical: passed to staff
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="whitespace-nowrap px-4 py-3 font-mono tabular-nums text-slate-700">
                      10:48 PM
                    </td>
                    <td className="px-2 py-3">
                      <span className="flex items-center gap-1.5 font-semibold">
                        <InstagramIcon className="h-3.5 w-3.5 shrink-0 text-mint" />
                        Zara T.
                      </span>
                      <span className="mt-0.5 block text-slate-700 sm:hidden">
                        Laser package, callback 10:30 AM
                      </span>
                    </td>
                    <td className="hidden px-2 py-3 sm:table-cell">
                      Laser package, callback 10:30 AM
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-block rounded-md border border-mint-deep/40 bg-emerald-50 px-2 py-0.5 font-semibold text-mint">
                        Callback requested
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="whitespace-nowrap px-4 py-3 font-mono tabular-nums text-slate-700">
                      10:55 PM
                    </td>
                    <td className="px-2 py-3">
                      <span className="flex items-center gap-1.5 font-semibold">
                        <FacebookIcon className="h-3.5 w-3.5 shrink-0 text-mint" />
                        Hina S.
                      </span>
                      <span className="mt-0.5 block text-slate-700 sm:hidden">
                        Clinic location and Saturday timings
                      </span>
                    </td>
                    <td className="hidden px-2 py-3 sm:table-cell">
                      Clinic location and Saturday timings
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-block px-2 py-0.5 text-slate-700">
                        Handled automatically
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Card 2 (5 Cols): Real Lahore Private Dental Studio Photo + Zero EHR Disruption */}
          <div className="lg:col-span-5 card-elevated-light lift flex flex-col justify-between rounded-[18px] p-6 sm:p-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
                <ClipboardCheck
                  className="w-3.5 h-3.5 text-emerald-600"
                  strokeWidth={2}
                />
                <span>No new software to learn</span>
              </div>
              <h3 className="mt-4 font-heading text-[1.1rem] leading-snug sm:text-[1.25rem] font-medium text-ink">
                Works alongside your current routine
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                You don&apos;t need to move patient records or retrain doctors.
                SovaDesk sits on top of how your front desk already works.
              </p>
            </div>

            <div className="mt-6 space-y-3.5">
              {/* Real Photorealistic Lahore Dental Studio Photograph */}
              <div className="relative h-44 w-full overflow-hidden rounded-[18px] border border-line">
                <Image
                  src="/images/dental-suite-lahore.jpg"
                  alt="Illustrative photo of a dental clinic"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover brightness-90"
                  loading="lazy"
                  suppressHydrationWarning
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ground/85 px-3.5 py-2 text-ink">
                  <span className="text-xs font-semibold">
                    Fits private dental &amp; skin studios
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  "Your current WhatsApp number",
                  "Instagram and Facebook DMs",
                  "Google Calendar",
                  "Phone and desktop browser",
                ].map((compat) => (
                  <div
                    key={compat}
                    className="flex items-start gap-1.5 rounded-xl border border-line bg-raised px-3 py-2.5 font-semibold text-ink"
                  >
                    <CheckCircle2
                      className="mt-0.5 w-3.5 h-3.5 text-mint-deep shrink-0"
                      strokeWidth={2.2}
                    />
                    <span>{compat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 3 (6 Cols): High-Contrast Obsidian Card — Roman Urdu Voice Notes */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-[18px] bg-raised p-6 sm:p-8 text-ink border border-line-strong">
            <div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-mint-deep/35 bg-mint-deep/15 px-3 py-1 font-mono text-xs font-semibold text-mint">
                <Mic className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Voice notes</span>
              </div>
              <h3 className="mt-4 font-heading text-[1.1rem] leading-snug sm:text-[1.25rem] font-medium text-ink">
                Roman Urdu &amp; Urdu Voice Notes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Patients rarely type clean English. SovaDesk is built to understand
                Urdu voice notes and Roman Urdu spelling, and replies with your
                own PKR fees.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-line bg-ground p-4 space-y-3">
              <div className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint-deep text-ground">
                  <Mic className="w-3.5 h-3.5" strokeWidth={2.2} />
                </span>
                <div className="flex-1 flex items-center gap-1">
                  {MINI_BARS.map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${Math.round(h * 0.22)}px` }}
                      className={`flex-1 rounded-full ${
                        i < 11 ? "bg-mint" : "bg-line-strong"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono text-xs text-slate-400">
                  Example
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-line bg-surface p-3">
                  <span className="font-mono text-xs text-slate-400">
                    Patient voice note
                  </span>
                  <p className="mt-1 font-medium text-ink">
                    &ldquo;Scaling polishing krwani hai kal shaam kitnay paisay
                    lagain gay?&rdquo;
                  </p>
                </div>
                <div className="rounded-xl border border-mint-deep/35 bg-mint-deep/15 p-3">
                  <span className="font-mono text-xs text-mint">
                    Clinic reply
                  </span>
                  <p className="mt-1 font-mono text-xs font-bold text-mint">
                    Ultrasonic Scaling • PKR 6,500 • Tomorrow 6:00 PM available
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4 (6 Cols): Fixed rules for medical questions */}
          <div className="lg:col-span-6 card-elevated-light lift flex flex-col justify-between rounded-[18px] p-6 sm:p-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-fuchsia-200 bg-fuchsia-950/60 px-3 py-1 font-mono text-xs font-semibold text-fuchsia-200">
                <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Medical safety</span>
              </div>
              <h3 className="mt-4 font-heading text-[1.1rem] leading-snug sm:text-[1.25rem] font-medium text-ink">
                Fixed rules for medical questions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Medical questions always go to your staff, so SovaDesk{" "}
                <strong className="text-ink">
                  never prescribes medicine or diagnoses symptoms
                </strong>
                . When your staff types a message, the bot stops replying.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-line bg-raised p-4 space-y-2.5">
              <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-ink">
                  Pain, bleeding, swelling or medicine question
                </span>
                <span className="rounded-md bg-pink-950 border border-pink-200 px-2 py-0.5 font-mono text-xs font-bold text-pink-200">
                  Held for staff
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-fuchsia-200 bg-fuchsia-950/60 px-3.5 py-2.5 text-xs">
                <span className="font-bold text-fuchsia-200">
                  Marked as medical, moved to Needs staff
                </span>
                <span className="rounded border border-fuchsia-400/40 bg-fuchsia-950/70 px-2 py-0.5 font-mono text-xs font-bold text-fuchsia-200">
                  No medicine advised
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs text-slate-600">
                <PauseCircle
                  className="w-4 h-4 text-emerald-600 shrink-0"
                  strokeWidth={2}
                />
                <span>
                  <strong className="text-ink">
                    Staff takeover:
                  </strong>{" "}
                  The bot pauses when a staff member replies.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
