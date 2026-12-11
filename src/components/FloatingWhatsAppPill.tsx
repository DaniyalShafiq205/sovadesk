"use client";

import React, { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ChannelIcons";
import { getWhatsAppUrl, siteConfig } from "@/config/site";

export function FloatingWhatsAppPill() {
  const [scrolledPast, setScrolledPast] = useState(false);
  const [formInView, setFormInView] = useState(false);

  // Stay out of the way of the hero; appear once the visitor has started reading.
  useEffect(() => {
    const onScroll = () => setScrolledPast(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The pilot form already offers WhatsApp; hide the pill while it is on screen.
  useEffect(() => {
    const form = document.getElementById("pilot-form");
    if (!form || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting));
    io.observe(form);
    return () => io.disconnect();
  }, []);

  const show = scrolledPast && !formInView;

  return (
    <div
      className={`fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 transition-all duration-500 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Try the live demo on WhatsApp ${siteConfig.whatsappDisplay}`}
        tabIndex={show ? 0 : -1}
        className="group inline-flex h-12 w-12 items-center justify-center gap-2.5 rounded-full border border-line-strong bg-raised text-[13px] font-medium text-ink transition-transform duration-300 hover:-translate-y-0.5 sm:h-auto sm:min-h-11 sm:w-auto sm:justify-start sm:py-1.5 sm:pl-1.5 sm:pr-4"
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#A78BFA] text-ground">
          <WhatsAppIcon className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline">Try the live demo on WhatsApp</span>
      </a>
    </div>
  );
}
