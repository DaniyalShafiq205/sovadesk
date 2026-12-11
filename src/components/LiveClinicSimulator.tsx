"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mic,
  ShieldAlert,
  Play,
  Pause,
  RotateCcw,
  CheckCheck,
  Lock,
  BellRing,
  CheckCircle2,
  Phone,
  Video,
  ChevronLeft,
  Wifi,
  BatteryFull,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon, InstagramIcon } from "@/components/ChannelIcons";

type ScenarioId = "voice" | "medical" | "instagram";

const WAVEFORM_BARS = [
  34, 62, 46, 86, 96, 66, 50, 90, 74, 42, 68, 94, 80, 54, 86, 98, 64, 48, 76,
  88, 56, 40, 70, 52,
];

export function LiveClinicSimulator() {
  const [activeTab, setActiveTab] = useState<ScenarioId>("voice");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(100);
  const [simStep, setSimStep] = useState<number>(2);
  const prefersReducedMotion = useReducedMotion();

  const triggerReplay = (tab: ScenarioId) => {
    setActiveTab(tab);
    setIsPlayingAudio(false);
    setAudioProgress(100);
    if (prefersReducedMotion) {
      setSimStep(2);
      return;
    }
    setSimStep(1);
  };

  useEffect(() => {
    if (simStep === 1) {
      const timer = setTimeout(() => setSimStep(2), 600);
      return () => clearTimeout(timer);
    }
  }, [simStep]);

  useEffect(() => {
    if (!isPlayingAudio) return;
    const interval = setInterval(() => {
      setAudioProgress((prev) => {
        if (prev >= 100) {
          setIsPlayingAudio(false);
          return 100;
        }
        return Math.min(100, prev + 4);
      });
    }, 120);
    return () => clearInterval(interval);
  }, [isPlayingAudio]);

  const handleTogglePlay = () => {
    if (isPlayingAudio) {
      setIsPlayingAudio(false);
    } else {
      setAudioProgress(0);
      setIsPlayingAudio(true);
    }
  };

  const tabs: {
    id: ScenarioId;
    label: string;
    shortLabel: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: "voice",
      label: "Urdu Voice Note",
      shortLabel: "Voice Note",
      icon: <Mic className="w-3.5 h-3.5" strokeWidth={1.85} />,
    },
    {
      id: "medical",
      label: "Medical safety",
      shortLabel: "Medical",
      icon: <ShieldAlert className="w-3.5 h-3.5" strokeWidth={1.85} />,
    },
    {
      id: "instagram",
      label: "10:48 PM IG Ad",
      shortLabel: "IG Ad",
      icon: <InstagramIcon className="w-3.5 h-3.5" />,
    },
  ];

  const tabRefs = useRef<Record<ScenarioId, HTMLButtonElement | null>>({
    voice: null,
    medical: null,
    instagram: null,
  });

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    const id = tabs[next].id;
    triggerReplay(id);
    tabRefs.current[id]?.focus();
  };

  const isMedical = activeTab === "medical";
  const isInstagram = activeTab === "instagram";

  return (
    <div id="live-demo" className="scroll-mt-24 w-full max-w-[470px] mx-auto">
      <p className="mb-2 text-xs text-slate-600">
        Scripted example. Names, prices and times are illustrative.
      </p>
      {/* Top Scenario Switcher Pill Bar */}
      <div
        role="tablist"
        aria-label="Clinic reception scenarios"
        className="mb-4 grid grid-cols-3 gap-1.5 rounded-xl border border-line bg-raised p-1.5"
      >
        {tabs.map((tab, index) => {
          const isSelected = activeTab === tab.id;
          const isAlert = tab.id === "medical";
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              id={`sim-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`sim-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => triggerReplay(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                isSelected
                  ? isAlert
                    ? "bg-fuchsia-950/70 text-fuchsia-200 ring-1 ring-fuchsia-400/40"
                    : "bg-line-strong text-ink"
                  : "text-muted hover:text-ink hover:bg-surface"
              }`}
            >
              <span className="shrink-0">{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Realistic Titanium iPhone 16 Pro Frame */}
      <div className="relative rounded-[42px] border border-line-strong bg-raised p-[9px]">
        {/* Subtle Titanium Side Hardware Buttons */}
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -left-[3px] top-28 h-9 w-[3px] rounded-l-md bg-line-strong"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -left-[3px] top-40 h-12 w-[3px] rounded-l-md bg-line-strong"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -right-[3px] top-34 h-16 w-[3px] rounded-r-md bg-line-strong"
        />

        {/* Inner OLED Screen */}
        <div
          className={`overflow-hidden rounded-[34px] border border-black ${
            isInstagram ? "bg-surface" : "bg-[#0A0818]"
          }`}
        >
          {/* iOS Dynamic Island & Status Bar */}
          <div
            className={`flex items-center justify-between px-6 pt-3 pb-2 text-xs font-semibold text-white ${
              isInstagram ? "bg-raised" : "bg-[#17133A]"
            }`}
          >
            <span className="font-mono text-xs">
              {isInstagram ? "22:48" : isMedical ? "22:26" : "22:12"}
            </span>
            {/* Dynamic Island */}
            <div className="flex h-5 w-24 items-center justify-end rounded-full bg-black px-2">
              <span className="h-2 w-2 rounded-full bg-mint-deep/80" />
            </div>
            <div className="flex items-center gap-1.5 text-slate-800">
              <span className="font-mono text-xs">4G</span>
              <Wifi className="w-3.5 h-3.5" strokeWidth={2} />
              <BatteryFull className="w-4 h-4 text-mint" strokeWidth={2} />
            </div>
          </div>

          {/* Authentic WhatsApp / Instagram Direct App Header */}
          <div
            className={`flex items-center justify-between border-b border-white/8 px-3.5 py-2.5 ${
              isInstagram ? "bg-raised" : "bg-[#17133A]"
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <ChevronLeft className="w-4 h-4 text-slate-300 shrink-0" />
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-mint-deep/50">
                <Image
                  src="/images/doctor-avatar-pk.jpg"
                  alt="Clifton Skin & Dental Clinic Avatar"
                  fill
                  sizes="36px"
                  className="object-cover"
                  loading="eager"
                  suppressHydrationWarning
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="truncate text-xs sm:text-[13px] font-semibold text-white">
                    {isInstagram
                      ? "clifton.skin.dental"
                      : "Dr. Sana Skin & Dental"}
                  </p>
                  <CheckCircle2 className="w-3.5 h-3.5 text-mint-deep shrink-0" />
                </div>
                <p className="truncate font-mono text-xs text-mint">
                  {isInstagram
                    ? "Instagram • Auto-reply"
                    : isMedical && simStep === 2
                    ? "● Bot paused • Staff alerted"
                    : "● Online • Replies in about 5s"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 pr-1 text-slate-300">
              <Video className="w-4 h-4" strokeWidth={1.75} />
              <Phone className="w-3.5 h-3.5" strokeWidth={1.75} />
            </div>
          </div>

          {/* Chat Thread Canvas */}
          <div
            className={`min-h-[385px] sm:min-h-[400px] p-3.5 sm:p-4 flex flex-col justify-between ${
              isInstagram ? "bg-surface" : "bg-whatsapp-dark"
            }`}
          >
              {/* TAB 1: ROMAN URDU VOICE NOTE */}
              <div
                role="tabpanel"
                id="sim-panel-voice"
                aria-labelledby="sim-tab-voice"
                hidden={activeTab !== "voice"}
                tabIndex={0}
              >
              {activeTab === "voice" && (
                <motion.div
                  key="voice-tab"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3.5"
                >
                  <div className="flex justify-center">
                    <span className="rounded-lg bg-[#120F33] px-2.5 py-1 font-mono text-xs text-slate-400 border border-white/5">
                       Example: Ayesha K. • Clifton, Karachi • 10:12 PM
                    </span>
                  </div>

                  {/* Incoming WhatsApp Dark Voice Bubble */}
                  <div className="max-w-[90%] rounded-2xl rounded-tl-xs bg-[#17133A] p-3 text-white border border-white/6">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleTogglePlay}
                        aria-label={
                          isPlayingAudio
                            ? "Pause patient Roman Urdu voice note"
                            : "Play the Roman Urdu voice note example (no audio)"
                        }
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint-deep text-ground hover:bg-mint transition-colors cursor-pointer"
                      >
                        {isPlayingAudio ? (
                          <Pause className="w-4 h-4" strokeWidth={2.4} />
                        ) : (
                          <Play className="w-4 h-4 ml-0.5" strokeWidth={2.4} />
                        )}
                      </button>

                      <div className="flex-1">
                        <div className="flex h-6 items-center gap-[2.5px]">
                          {WAVEFORM_BARS.map((height, idx) => {
                            const barThreshold =
                              ((idx + 1) / WAVEFORM_BARS.length) * 100;
                            const active = audioProgress >= barThreshold;
                            return (
                              <span
                                key={idx}
                                style={{
                                  height: `${Math.max(5, Math.round(height * 0.22))}px`,
                                }}
                                className={`flex-1 rounded-full transition-colors duration-150 ${
                                  active ? "bg-mint" : "bg-line-strong"
                                }`}
                              />
                            );
                          })}
                        </div>
                        <div className="mt-1 flex items-center justify-between font-mono text-xs text-slate-400">
                          <span>
                            {isPlayingAudio
                              ? `0:0${Math.min(
                                  6,
                                  Math.ceil((audioProgress / 100) * 6)
                                )}`
                              : "0:06"}{" "}
                            • Roman Urdu voice note
                          </span>
                          <span>10:12 PM</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2.5 rounded-xl bg-[#0F0C26] px-2.5 py-2 text-xs leading-snug text-slate-300 border border-white/6">
                      <span className="font-mono text-xs font-semibold  text-mint block mb-0.5">
                        Voice note transcript:
                      </span>
                      &ldquo;Assalam-o-Alaikum, HydraFacial ke charges kya hain
                      aur Saturday shaam Dr. Sana available hongi?&rdquo;
                    </div>
                  </div>

                  {/* Outgoing Authentic WhatsApp Emerald Bubble */}
                  {simStep === 1 ? (
                    <div className="ml-auto inline-flex items-center gap-2 rounded-2xl bg-[#3A2A9A] px-3.5 py-2 text-xs text-emerald-800">
                      <span className="h-2 w-2 animate-ping rounded-full bg-mint" />
                      <span>Checking Dr. Sana&apos;s Saturday slots...</span>
                    </div>
                  ) : (
                    <motion.div
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      className="ml-auto max-w-[92%] rounded-2xl rounded-tr-xs bg-[#3A2A9A] p-3 text-xs leading-relaxed text-white border border-mint-deep/25"
                    >
                      <p>
                        Wa-Alaikum-Assalam Ayesha! Clinic mein HydraFacial ke 2
                        packages hain:
                      </p>
                      <div className="my-2 space-y-1 rounded-xl bg-black/25 p-2.5 font-mono text-xs border border-white/10">
                        <div className="flex justify-between">
                          <span className="text-slate-800">
                            • Signature HydraFacial
                          </span>
                          <span className="font-bold text-mint">
                            PKR 12,500
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-800">
                            • Platinum + LED Booster
                          </span>
                          <span className="font-bold text-mint">
                            PKR 16,500
                          </span>
                        </div>
                      </div>
                      <p>
                        <strong>Dr. Sana</strong> iss Saturday{" "}
                        <span className="font-mono font-bold text-mint">
                          5:30 PM
                        </span>{" "}
                        aur{" "}
                        <span className="font-mono font-bold text-mint">
                          7:00 PM
                        </span>{" "}
                        par available hain. Konsa slot book kar doon?
                      </p>
                      <div className="mt-1.5 flex items-center justify-end gap-1 font-mono text-xs text-emerald-800/80">
                        <span>10:12 PM</span>
                        <CheckCheck className="w-3.5 h-3.5 text-[#A78BFA]" />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
              </div>

              {/* TAB 2: MEDICAL EMERGENCY GUARDRAIL */}
              <div
                role="tabpanel"
                id="sim-panel-medical"
                aria-labelledby="sim-tab-medical"
                hidden={activeTab !== "medical"}
                tabIndex={0}
              >
              {activeTab === "medical" && (
                <motion.div
                  key="medical-tab"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="flex justify-center">
                    <span className="rounded-lg bg-[#120F33] px-2.5 py-1 font-mono text-xs text-slate-400 border border-white/5">
                      Example: Bilal M. • Gulberg III, Lahore • 10:26 PM
                    </span>
                  </div>

                  {/* Patient Urgent Symptom Message */}
                  <div className="max-w-[90%] rounded-2xl rounded-tl-xs bg-[#17133A] p-3 text-xs leading-relaxed text-white border border-white/6">
                    <p>
                      &ldquo;Daant mein shadeed dard aur khoon aa raha hai,
                      konsi dawai khaun? Please jaldi bata dein.&rdquo;
                    </p>
                    <div className="mt-1.5 flex items-center justify-between font-mono text-xs text-pink-300">
                      <span>Pain, bleeding, medicine question</span>
                      <span className="text-slate-400">10:26 PM</span>
                    </div>
                  </div>

                  {simStep === 1 ? (
                    <div className="ml-auto inline-flex items-center gap-2 rounded-2xl bg-pink-950/60 border border-pink-400/40 px-3.5 py-2 text-xs text-pink-200">
                      <ShieldAlert className="w-3.5 h-3.5 animate-pulse" />
                      <span>Medical question found, passing to staff...</span>
                    </div>
                  ) : (
                    <>
                      <motion.div
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 6 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        className="ml-auto max-w-[92%] rounded-2xl rounded-tr-xs bg-raised p-3 text-xs leading-relaxed text-white border border-fuchsia-300/35"
                      >
                        <div className="mb-1.5 inline-flex items-center gap-1 rounded-md bg-fuchsia-400/20 border border-fuchsia-300/30 px-2 py-0.5 font-mono text-xs font-semibold text-fuchsia-300">
                          <Lock className="w-2.5 h-2.5" />
                          No medical advice given
                        </div>
                        <p>
                          Wa-Alaikum-Assalam Bilal sahib. Main ne aapka message
                          clinic team ko forward kar diya hai. Clinic khulne par
                          team ise sab se pehle dekhegi. Agar halat emergency
                          ho to qareebi hospital se rabta karein.
                        </p>
                        <div className="mt-1 flex items-center justify-end gap-1 font-mono text-xs text-slate-400">
                          <span>10:26 PM</span>
                          <CheckCheck className="w-3.5 h-3.5 text-[#A78BFA]" />
                        </div>
                      </motion.div>

                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, scale: 0.97 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        className="rounded-xl border border-fuchsia-400/40 bg-fuchsia-950/65 p-2.5 text-xs text-fuchsia-100"
                      >
                        <div className="flex items-start gap-2">
                          <BellRing className="w-4 h-4 text-fuchsia-300 shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-semibold text-white text-xs">
                                Bot paused, staff see this when the clinic opens
                              </span>
                              <span className="rounded bg-fuchsia-300 px-1.5 py-0.5 font-mono text-xs font-bold text-ground">
                                Medical: passed to staff
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-fuchsia-200/90">
                              Moved from{" "}
                              <strong>Handled automatically</strong> to{" "}
                              <strong>Needs staff</strong>.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </>
                  )}
                </motion.div>
              )}
              </div>

              {/* TAB 3: INSTAGRAM AD LEAD */}
              <div
                role="tabpanel"
                id="sim-panel-instagram"
                aria-labelledby="sim-tab-instagram"
                hidden={activeTab !== "instagram"}
                tabIndex={0}
              >
              {activeTab === "instagram" && (
                <motion.div
                  key="instagram-tab"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="flex justify-center">
                    <span className="rounded-lg bg-white/6 px-2.5 py-1 font-mono text-xs text-slate-300 border border-white/8">
                      Example: @zara.tariq_ • Clinic closed, 10:48 PM
                    </span>
                  </div>

                  {/* Authentic IG Reel Reply Card with Real Clinic Photograph */}
                  <div className="max-w-[90%] rounded-2xl rounded-tl-xs bg-[#17133A] p-2.5 text-white border border-white/10 space-y-2">
                    <div className="flex items-center gap-2.5 rounded-xl bg-black/45 p-2 border border-white/8">
                      <div className="relative h-12 w-11 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src="/images/aesthetic-laser-reel.jpg"
                          alt="Islamabad Dermatology Laser & HydraFacial Reel"
                          fill
                          sizes="48px"
                          className="object-cover"
                          loading="lazy"
                          suppressHydrationWarning
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-mint">
                          <Sparkles className="w-2.5 h-2.5" />
                          Replied to a sponsored reel
                        </span>
                        <p className="truncate text-xs font-medium text-white">
                          Diode laser &amp; HydraFacial studio
                        </p>
                      </div>
                    </div>

                    <p className="px-1 text-xs leading-relaxed text-slate-800">
                      &ldquo;Hi! Saw your laser reel. Full face laser hair
                      removal package kitne ka hai?&rdquo;
                    </p>
                  </div>

                  {simStep === 1 ? (
                    <div className="ml-auto inline-flex items-center gap-2 rounded-2xl bg-mint-deep/20 border border-mint-deep/40 px-3.5 py-2 text-xs text-emerald-800">
                      <span className="h-2 w-2 animate-ping rounded-full bg-mint" />
                      <span>Reading the 10:48 PM ad enquiry...</span>
                    </div>
                  ) : (
                    <motion.div
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      className="ml-auto max-w-[92%] rounded-2xl rounded-tr-xs bg-raised p-3 text-xs leading-relaxed text-white border border-mint-deep/40"
                    >
                      <p>
                        Hi Zara! Full Face Diode Laser is{" "}
                        <span className="font-mono font-bold text-mint">
                          PKR 8,500/session
                        </span>{" "}
                        (or{" "}
                        <span className="font-mono font-bold text-mint">
                          PKR 28,000
                        </span>{" "}
                        for 4 sessions + free doctor patch-test).
                      </p>
                      <p className="mt-1.5">
                        Clinic iss waqt closed hai — apna{" "}
                        <strong>WhatsApp number</strong> bhej dein taake hum kal
                        subah{" "}
                        <span className="font-mono font-bold text-mint">
                          10:30 AM
                        </span>{" "}
                        par aapka Friday slot confirm kar dein.
                      </p>
                      <div className="mt-2 flex items-center justify-between rounded-lg bg-black/30 px-2.5 py-1.5 font-mono text-xs">
                        <span className="inline-flex items-center gap-1 font-semibold text-mint">
                          <CheckCircle2 className="w-3 h-3" />
                          10:30 AM callback set
                        </span>
                        <span className="text-emerald-800/80">10:48 PM</span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
              </div>

            {/* Bottom iOS Input Bar */}
            <div className="mt-3 flex items-center justify-between gap-2 rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-2 text-xs text-slate-400">
              <span className="truncate">
                {activeTab === "voice"
                  ? "Tap play to see how the voice note is handled (no audio)"
                  : activeTab === "medical"
                  ? "Bot stays quiet until staff resolves"
                  : "Overnight Instagram enquiry captured"}
              </span>
              <button
                type="button"
                onClick={() => triggerReplay(activeTab)}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-ink hover:bg-white/20 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-2.5 h-2.5" />
                <span>Replay</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Clinic Reception Desk Live Status Bar Below Phone */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-muted">
          {isInstagram ? (
            <InstagramIcon className="w-3.5 h-3.5 text-mint" />
          ) : (
            <WhatsAppIcon className="w-3.5 h-3.5 text-mint" />
          )}
          <span className="font-medium">Clinic desk:</span>
        </div>

        {isMedical && simStep === 2 ? (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-fuchsia-950/60 border border-fuchsia-400/40 px-2.5 py-1 font-mono text-xs font-semibold text-fuchsia-200">
            <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-300 animate-ping" />
            Needs staff
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-mint-deep/40 px-2.5 py-1 font-mono text-xs font-semibold text-mint">
            <span className="h-1.5 w-1.5 rounded-full bg-mint-deep" />
            Handled automatically
          </span>
        )}
      </div>
    </div>
  );
}
