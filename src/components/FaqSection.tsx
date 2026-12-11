"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ChannelIcons";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  const faqs: FaqItem[] = [
    {
      question:
        "Will I have to shut down my existing clinic WhatsApp number?",
      answer: (
        <>
          <strong>No. Your main clinic number stays untouched.</strong> We set up a
          separate number for ads and online booking, connected to the WhatsApp
          Business Platform alongside your Instagram and Facebook DMs. All paid ad
          clicks and website bookings route through SovaDesk, while your legacy
          WhatsApp Business app continues operating normally on your front-desk
          phone.
        </>
      ),
    },
    {
      question: "What if the bot gives wrong medical advice to a patient?",
      answer: (
        <>
          SovaDesk follows fixed medical-safety rules. It is not allowed to suggest medications, dosages, diagnoses, or
          post-operative medical instructions. Whenever a patient mentions acute
          pain, bleeding, swelling, allergy, or asks{" "}
          <em>&ldquo;konsi dawai khaun?&rdquo;</em>, SovaDesk sends a short
          neutral reply, marks the chat as a medical question, alerts your
          receptionist, and{" "}
          <strong>pauses automated replies</strong> on that conversation.
        </>
      ),
    },
    {
      question:
        "Can it understand Roman Urdu voice notes and typos?",
      answer: (
        <>
          Whether a patient types{" "}
          <em>&ldquo;hydrafacial k charges bta dain&rdquo;</em> or sends a
          voice note in Urdu or Roman Urdu, SovaDesk is built to understand it and
          usually replies in about five seconds. Don&apos;t take our word for
          it:{" "}
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-emerald-700 underline underline-offset-4 hover:text-emerald-800"
          >
            send a live voice note to {siteConfig.whatsappDisplay} right now
          </a>{" "}
          and test it yourself.
        </>
      ),
    },
    {
      question: "Will this replace my receptionist?",
      answer: (
        <>
          No. It takes the repetitive messages, like{" "}
          <em>&ldquo;fees kya hai?&rdquo;</em> and{" "}
          <em>&ldquo;location bhej dein&rdquo;</em>, and handles overnight
          enquiries, so your front-desk staff can focus on patients in the
          clinic and confirmed bookings.
        </>
      ),
    },
    {
      question: "What does the Pilot plan include, and what does Meta charge?",
      answer: (
        <>
          Up to 5 staff logins and 1,000 active monthly patients are included in
          the flat{" "}
          <span className="font-mono font-semibold">PKR 12,000/mo</span> Pilot
          plan. Meta bills its own message fees directly to your clinic&apos;s
          card, so what you see in the pricing section is the whole SovaDesk
          fee.
        </>
      ),
    },
    {
      question: "Do I need a card to start the pilot?",
      answer: (
        <>
          SovaDesk does not charge for the 14-day pilot. Meta bills its own
          message fees directly to your clinic&apos;s card on Meta&apos;s
          platform; see the pricing section for what is and isn&apos;t included.
        </>
      ),
    },
    {
      question: "Where does patient data go, and who can see it?",
      answer: (
        <>
          Your clinic stays in control of its patient enquiries, and SovaDesk
          handles them only on the clinic&apos;s behalf. We never sell, rent or
          share clinic lead lists or patient data, and deletion requests are
          covered in our{" "}
          <Link
            href="/privacy"
            className="font-semibold text-emerald-700 underline underline-offset-4 hover:text-emerald-800"
          >
            privacy policy
          </Link>
          .
        </>
      ),
    },
    {
      question: "Who is behind SovaDesk?",
      answer: (
        <>
          SovaDesk is a Karachi-based team serving dental and aesthetic clinics
          across Pakistan. You can message us directly on WhatsApp at{" "}
          {siteConfig.whatsappDisplay}.
        </>
      ),
    },
    {
      question: "Does Meta’s verification slow things down?",
      answer: (
        <>
          The 24-hour estimate covers our own setup work. Meta&apos;s checks for
          a WhatsApp Business number run on Meta&apos;s schedule, so we
          can&apos;t promise a date for those.
        </>
      ),
    },
    {
      question: "How long does it take to go live?",
      answer: (
        <>
          Our setup takes about <strong>24 hours</strong> once you share your
          treatment rate card, doctor consultation timings, and clinic address
          pin on WhatsApp. We build and test your clinic&apos;s answers for you
          before the 14-day free pilot starts.
        </>
      ),
    },
  ];

  return (
    <section
      id="faq"
      className="scroll-mt-24 border-b border-slate-200/80 bg-ground py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Column + Live Clinic Support Card */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="font-heading text-[1.6rem] leading-[1.15] font-medium text-ink sm:text-3xl lg:text-[2.2rem]">
                Straight answers to clinical questions.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Built specifically around how private dental and dermatology
                clinics operate in Pakistan.
              </p>
            </div>

            {/* Real Photographic Test-It-Live Card */}
            <div className="rounded-[18px] border border-line-strong bg-gradient-to-b from-[#1E1850] to-surface p-6 text-ink">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-ground">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">
                    Test it yourself
                  </p>
                  <p className="text-xs text-mint">
                    Live demo, any hour
                  </p>
                </div>
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
                Send a Roman Urdu voice note or a treatment fee question to the demo
                line and see how it responds.
              </p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-mint px-4 py-3 text-sm font-bold text-ground hover:bg-white transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Message {siteConfig.whatsappDisplay}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right 8 Columns: Accordion Stack */}
          <div className="lg:col-span-8 space-y-3.5">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-[18px] border transition-colors ${
                    isOpen
                      ? "border-line-strong bg-surface"
                      : "border-line bg-surface hover:border-line-strong"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="text-[15px] sm:text-base font-semibold text-ink">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? "bg-signal text-white"
                          : "bg-raised text-muted"
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        strokeWidth={2.2}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.2, ease: "easeOut" }}
                      >
                        <div className="border-t border-line px-6 py-4.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
