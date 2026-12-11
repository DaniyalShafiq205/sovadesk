import React from "react";
import Image from "next/image";
import { Moon, MicOff, ShieldAlert } from "lucide-react";

const PROBLEMS = [
  {
    tag: "After hours",
    title: "The 10 PM ad leak",
    description:
      "Your ads run all evening, and enquiries keep arriving after the clinic closes. A reply that waits until morning gives a patient who was ready to book time to message another clinic.",
    note: "SovaDesk usually replies in about five seconds, day or night.",
    icon: Moon,
    alert: false,
  },
  {
    tag: "Voice notes",
    title: "The voice-note bottleneck",
    description:
      "Many patients send a voice note in Roman Urdu instead of typing. Menu-style bots break on them, and your receptionist is left with a pile of unread audio.",
    note: "Roman Urdu voice notes are understood and answered.",
    icon: MicOff,
    alert: false,
  },
  {
    tag: "Clinical safety",
    title: "The wrong-advice fear",
    description:
      "Doctors rightly refuse chatbots that might suggest a medication, a dosage or a post-op instruction. One wrong answer puts a patient at risk and costs years of clinical trust.",
    note: "Medical questions are never answered by the bot. Your staff are alerted.",
    icon: ShieldAlert,
    alert: true,
  },
] as const;

export function RevenueLeakSection() {
  return (
    <section className="relative border-b border-line bg-ground py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="font-heading text-[1.6rem] leading-[1.15] tracking-[-0.03em] text-ink sm:text-3xl lg:text-[2.2rem]">
              Ad enquiries arrive at night. Replies arrive in the morning.
            </h2>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              Running dental and aesthetic campaigns in Karachi, Lahore or
              Islamabad isn&apos;t an ad problem. It&apos;s an after-hours
              response problem, and a question of whether doctors can trust
              what the bot says.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[18px] border border-line bg-surface">
              <div className="relative h-60 w-full sm:h-72">
                <Image
                  src="/images/clinic-reception-karachi.jpg"
                  alt="Illustration: evening clinic reception"
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover brightness-90"
                  loading="lazy"
                  suppressHydrationWarning
                />
              </div>
              <p className="px-5 py-3 text-sm text-ink">
                The front desk is closed. The enquiry doesn&apos;t wait.
                <span className="mt-1 block text-xs text-faint">Illustrative photo</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROBLEMS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="card-elevated-light lift flex flex-col justify-between rounded-[18px] p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-muted">
                      {item.tag}
                    </span>
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                        item.alert
                          ? "border-red-500/30 bg-red-500/10 text-red-500"
                          : "border-line bg-raised text-ink"
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.85} />
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>

                <p className="mt-7 border-t border-line pt-4 text-sm font-medium text-ink">
                  {item.note}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
