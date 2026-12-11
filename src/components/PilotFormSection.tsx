"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, ArrowUpRight, AlertCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/ChannelIcons";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { PLAN_EVENT, PLAN_STORAGE_KEY } from "@/components/PricingSection";

const SPECIALTIES = [
  "Dental Clinic",
  "Aesthetic / Dermatology",
  "Hair Transplant",
  "Multi-Specialty / Other",
] as const;

type Field = "clinicName" | "city" | "specialty" | "whatsapp";

const FIELD_IDS: Record<Field, string> = {
  clinicName: "clinic-name",
  city: "clinic-city",
  specialty: "clinic-specialty",
  whatsapp: "clinic-whatsapp",
};

// Accepts 03xx-xxxxxxx, +923xxxxxxxxx and 923xxxxxxxxx (spaces, dashes, brackets allowed)
const PLANS = {
  pilot: {
    label: "14-day free pilot",
    heading: "Request your 14-day free pilot",
    intro: "I'd like to start the 14-day free pilot:",
    button: "Open WhatsApp to request the pilot",
  },
  growth: {
    label: "Standard Growth plan",
    heading: "Request the Growth plan",
    intro: "I'd like to request the Standard Growth plan:",
    button: "Open WhatsApp to request the Growth plan",
  },
  multi: {
    label: "Multi-Branch / Chain",
    heading: "Tell us about your branches",
    intro: "I'd like to discuss the Multi-Branch plan:",
    button: "Open WhatsApp to send your request",
  },
} as const;
type PlanKey = keyof typeof PLANS;

const PK_MOBILE = /^(?:\+92|92|0)3\d{9}$/;

const inputBase =
  "w-full rounded-lg border px-3.5 py-2.5 text-base sm:text-sm text-ink placeholder:text-faint focus:outline-none focus:border-signal focus:ring-2 focus:ring-signal/40";

export function PilotFormSection() {
  const [clinicName, setClinicName] = useState("");
  const [city, setCity] = useState("");
  const [specialty, setSpecialty] = useState<string>("");
  const [whatsapp, setWhatsapp] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [plan, setPlan] = useState<PlanKey>("pilot");
  const [trap, setTrap] = useState("");
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // A pricing button chooses the plan before scrolling here.
  useEffect(() => {
    const isPlan = (v: unknown): v is PlanKey =>
      typeof v === "string" && v in PLANS;
    // Read after mount (sessionStorage does not exist during prerender).
    const restore = setTimeout(() => {
      try {
        const stored = sessionStorage.getItem(PLAN_STORAGE_KEY);
        if (isPlan(stored)) setPlan(stored);
      } catch {
        /* storage unavailable */
      }
    }, 0);
    const onPlan = (e: Event) => {
      const next = (e as CustomEvent).detail;
      if (isPlan(next)) setPlan(next);
    };
    window.addEventListener(PLAN_EVENT, onPlan);
    return () => {
      clearTimeout(restore);
      window.removeEventListener(PLAN_EVENT, onPlan);
    };
  }, []);

  useEffect(() => {
    if (submittedUrl) successRef.current?.focus();
  }, [submittedUrl]);

  const validate = () => {
    const next: Partial<Record<Field, string>> = {};
    if (clinicName.trim().length < 2) {
      next.clinicName = "Enter your clinic's name.";
    }
    if (city.trim().length < 2) {
      next.city = "Enter your city, for example Karachi, Lahore or Islamabad.";
    }
    if (!SPECIALTIES.includes(specialty as (typeof SPECIALTIES)[number])) {
      next.specialty = "Choose your clinic's specialty.";
    }
    const cleanPhone = whatsapp.replace(/[\s\-()]/g, "");
    if (!PK_MOBILE.test(cleanPhone)) {
      next.whatsapp =
        "Enter a Pakistani mobile number such as 0300 1234567 or +92 300 1234567.";
    }
    setErrors(next);

    const firstInvalid = (Object.keys(FIELD_IDS) as Field[]).find(
      (f) => next[f]
    );
    if (firstInvalid) {
      document.getElementById(FIELD_IDS[firstInvalid])?.focus();
    }
    return !firstInvalid;
  };

  const clearError = (f: Field) => {
    if (errors[f]) setErrors((prev) => ({ ...prev, [f]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !validate()) return;

    const message = [
      `Assalam-o-Alaikum SovaDesk Team, ${PLANS[plan].intro}`,
      `• Plan: ${PLANS[plan].label}`,
      `• Clinic name: ${clinicName.trim()}`,
      `• City: ${city.trim()}`,
      `• Specialty: ${specialty}`,
      `• Clinic/owner WhatsApp: ${whatsapp.trim()}`,
    ].join("\n");
    const url = getWhatsAppUrl(message);

    setSubmitting(true);
    // Open synchronously inside the click so popup blockers allow it.
    // If it is blocked (some in-app browsers), the success view shows a link.
    window.open(url, "_blank", "noopener,noreferrer");

    // Also record the lead on our side so it survives if Send is never tapped.
    // A failure here never blocks the WhatsApp path.
    let failed = false;
    let wasSaved = false;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4000);
      const res = await fetch("/api/pilot-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinicName: clinicName.trim(),
          city: city.trim(),
          specialty,
          whatsapp: whatsapp.trim(),
          plan,
          website: trap,
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      const result = await res.json().catch(() => null);
      wasSaved = Boolean(res.ok && result?.saved);
      if (!res.ok) failed = true;
    } catch {
      failed = true; /* the WhatsApp message is the fallback */
    }

    setSaved(wasSaved);
    setSaveError(failed);
    setSubmitting(false);
    setSubmittedUrl(url);
  };

  const fieldProps = (f: Field) => ({
    id: FIELD_IDS[f],
    "aria-invalid": errors[f] ? (true as const) : undefined,
    "aria-describedby": errors[f] ? `${FIELD_IDS[f]}-error` : undefined,
  });

  const stateClass = (f: Field) =>
    errors[f] ? "border-red-500 bg-red-50/60" : "border-line-strong bg-raised";

  const errorMsg = (f: Field) =>
    errors[f] ? (
      <p
        id={`${FIELD_IDS[f]}-error`}
        role="alert"
        className="mt-1 flex items-start gap-1 text-sm text-red-700"
      >
        <AlertCircle className="mt-0.5 w-4 h-4 shrink-0" />
        <span>{errors[f]}</span>
      </p>
    ) : null;

  return (
    <section id="pilot-form" className="scroll-mt-24 bg-ground py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[18px] border border-line p-6 sm:p-10 lg:p-14" style={{ background: "radial-gradient(640px 320px at 88% 0%, rgba(108,71,255,0.28), transparent 70%), #100D26" }}>
          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left copy */}
            <div className="lg:col-span-6 space-y-5 text-ink">
              <h2 className="font-heading text-[1.6rem] font-medium leading-[1.2] text-ink sm:text-3xl lg:text-[2.1rem]">
                See SovaDesk handle your clinic&apos;s inquiries,{" "}
                <span className="text-mint">free for 14 days.</span>
              </h2>

              <p className="text-base leading-relaxed text-muted">
                Share your basic clinic details. We set up your treatment fees,
                doctor timings and Roman Urdu FAQs within 24 hours.
              </p>

              <ul className="space-y-3 pt-2 text-sm text-ink">
                {[
                  "Keep your existing clinic WhatsApp number as it is",
                  `No fee for the 14-day pilot, and PKR 0 setup on the ${siteConfig.pricing.pilot.name}`,
                  "Medical questions go to your staff from day one",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-mint"
                      strokeWidth={2.2}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-line pt-4 text-sm text-muted">
                Want to test the bot first? Try the live demo on WhatsApp:{" "}
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-semibold text-ink underline underline-offset-4 decoration-line-strong hover:decoration-ink"
                >
                  {siteConfig.whatsappDisplay}
                </a>
                .
              </div>
            </div>

            {/* Form card */}
            <div className="lg:col-span-6">
              <div className="rounded-[18px] border border-line-strong bg-[linear-gradient(180deg,#1C1552_0%,#17133A_70%)] p-6 sm:p-8">
                {submittedUrl ? (
                  <div
                    role="status"
                    className="space-y-4 py-4 text-center"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-6 h-6" strokeWidth={2.2} />
                    </div>
                    <h3
                      ref={successRef}
                      tabIndex={-1}
                      className="font-heading text-lg font-medium text-ink focus:outline-none"
                    >
                      One more step: tap Send in WhatsApp
                    </h3>
                    <p className="text-sm text-muted">
                      We prepared a WhatsApp message with the details for{" "}
                      <strong>{clinicName}</strong>. Tap <strong>Send</strong>{" "}
                      to confirm your request. If WhatsApp didn&apos;t open, use
                      the button below.
                    </p>
                    {saveError ? (
                      <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
                        Our server didn&apos;t answer, so please make sure you tap
                        Send in WhatsApp. That message is how we get your request.
                      </p>
                    ) : (
                      <p className="rounded-lg border border-line-strong px-3 py-2 text-sm text-muted">
                        {saved
                          ? "Your details were also saved on our side."
                          : "The WhatsApp message is how we receive your request."}
                      </p>
                    )}
                    <div className="pt-2 flex flex-col gap-2.5">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-emerald-glow inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-semibold"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Open WhatsApp</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedUrl(null)}
                        className="text-sm font-medium text-muted hover:text-ink cursor-pointer py-1.5"
                      >
                        Edit clinic details
                      </button>
                      <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0 })}
                        className="text-sm font-medium text-muted hover:text-ink cursor-pointer py-1.5"
                      >
                        Back to the page
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="relative space-y-4">
                    <div>
                      <h3 className="font-heading text-base sm:text-lg font-medium text-ink">
                        {PLANS[plan].heading}
                      </h3>
                      <p className="mt-0.5 text-sm text-muted">
                        This opens WhatsApp with your details filled in. Tap
                        Send to confirm.
                      </p>
                    </div>

                    {/* Clinic name */}
                    <div>
                      <label
                        htmlFor="clinic-name"
                        className="block text-sm font-semibold text-ink mb-1.5"
                      >
                        Clinic name *
                      </label>
                      <input
                        {...fieldProps("clinicName")}
                        type="text"
                        autoComplete="organization"
                        value={clinicName}
                        onChange={(e) => {
                          setClinicName(e.target.value);
                          clearError("clinicName");
                        }}
                        placeholder="e.g., Clifton Dental & Aesthetic Studio"
                        className={`${inputBase} ${stateClass("clinicName")}`}
                      />
                      {errorMsg("clinicName")}
                    </div>

                    {/* City & specialty */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="clinic-city"
                          className="block text-sm font-semibold text-ink mb-1.5"
                        >
                          City *
                        </label>
                        <input
                          {...fieldProps("city")}
                          type="text"
                          autoComplete="address-level2"
                          value={city}
                          onChange={(e) => {
                            setCity(e.target.value);
                            clearError("city");
                          }}
                          placeholder="Karachi / Lahore / Islamabad"
                          className={`${inputBase} ${stateClass("city")}`}
                        />
                        {errorMsg("city")}
                      </div>

                      <div>
                        <label
                          htmlFor="clinic-specialty"
                          className="block text-sm font-semibold text-ink mb-1.5"
                        >
                          Specialty *
                        </label>
                        <select
                          {...fieldProps("specialty")}
                          required
                          value={specialty}
                          onChange={(e) => {
                            setSpecialty(e.target.value);
                            clearError("specialty");
                          }}
                          className={`${inputBase} ${stateClass("specialty")} ${
                            specialty ? "" : "text-faint"
                          }`}
                        >
                          <option value="" disabled>
                            Choose one
                          </option>
                          {SPECIALTIES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        {errorMsg("specialty")}
                      </div>
                    </div>

                    {/* WhatsApp number */}
                    <div>
                      <label
                        htmlFor="clinic-whatsapp"
                        className="block text-sm font-semibold text-ink mb-1.5"
                      >
                        Your WhatsApp number *
                      </label>
                      <input
                        {...fieldProps("whatsapp")}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={whatsapp}
                        onChange={(e) => {
                          setWhatsapp(e.target.value);
                          clearError("whatsapp");
                        }}
                        placeholder="0300 1234567"
                        className={`${inputBase} font-mono ${stateClass("whatsapp")}`}
                      />
                      {errorMsg("whatsapp")}
                      <p className="mt-1.5 text-xs text-muted">
                        We use your number only to reply about the pilot.
                      </p>
                    </div>

                    {/* Plan */}
                    <div>
                      <label
                        htmlFor="clinic-plan"
                        className="mb-1.5 block text-sm font-semibold text-ink"
                      >
                        Plan
                      </label>
                      <select
                        id="clinic-plan"
                        value={plan}
                        onChange={(e) => setPlan(e.target.value as PlanKey)}
                        className={`${inputBase} border-line-strong bg-raised`}
                      >
                        {(Object.keys(PLANS) as PlanKey[]).map((k) => (
                          <option key={k} value={k}>
                            {PLANS[k].label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Honeypot: hidden from people and assistive tech */}
                    <div
                      aria-hidden="true"
                      className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                    >
                      <label htmlFor="clinic-website">Website</label>
                      <input
                        id="clinic-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={trap}
                        onChange={(e) => setTrap(e.target.value)}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-emerald-glow mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-semibold cursor-pointer disabled:cursor-wait disabled:opacity-70"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>{submitting ? "Sending…" : PLANS[plan].button}</span>
                      {!submitting && <ArrowUpRight className="w-4 h-4" />}
                    </button>

                    <p className="text-center text-xs text-muted">
                      The message goes to{" "}
                      <span className="font-mono font-medium text-ink">
                        {siteConfig.whatsappDisplay}
                      </span>
                      .
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
