"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { SovaDeskLogo } from "@/components/SovaDeskLogo";
import { WhatsAppIcon } from "@/components/ChannelIcons";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // Move focus into the drawer on open; return it to the toggle on close.
  useEffect(() => {
    if (mobileOpen) {
      drawerRef.current?.querySelector<HTMLElement>("a")?.focus();
    } else if (wasOpen.current) {
      toggleRef.current?.focus();
    }
    wasOpen.current = mobileOpen;
  }, [mobileOpen]);

  // Close the mobile drawer with Escape.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  // Scroll-spy: mark the nav link of the section currently in view.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const ids = siteConfig.navLinks.map((l) => l.href.split("#")[1]).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
          else setActiveId((cur) => (cur === e.target.id ? null : cur));
        }),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const demoWhatsAppHref = getWhatsAppUrl();

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>
      <div
        className={`transition-colors duration-200 ${
          scrolled || mobileOpen
            ? "bg-ground border-b border-line"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center rounded-lg"
            aria-label="SovaDesk Home"
          >
            <SovaDeskLogo />
          </Link>

          {/* Center Desktop Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {siteConfig.navLinks.map((item) => {
              const active = item.href.split("#")[1] === activeId;
              return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "location" : undefined}
                className={`link-draw py-1 text-[14px] font-medium transition-colors hover:text-ink ${
                  active ? "text-ink [background-size:100%_1px]" : "text-muted"
                }`}
              >
                {item.label}
              </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={demoWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-3.5 py-2 text-[13px] font-medium text-ink hover:bg-surface hover:text-ink hover:border-line transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-mint [a:hover_&]:text-mint" />
              <span>Try the live demo on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" strokeWidth={1.75} />
            </a>
            <Link
              href="/#pilot-form"
              className="btn-emerald-glow inline-flex items-center justify-center rounded-lg px-4 py-2 text-[13px] font-semibold"
            >
              Start the free pilot
            </Link>
          </div>

          {/* Mobile: primary CTA stays visible beside the menu toggle */}
          <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/#pilot-form"
            aria-label="Start the free pilot"
            className="btn-emerald-glow inline-flex min-h-11 items-center justify-center rounded-lg px-3.5 text-[13px] font-semibold"
          >
            Free pilot
          </Link>
          <button
            type="button"
            ref={toggleRef}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-controls="mobile-nav"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line-strong text-ink hover:bg-surface transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div id="mobile-nav" ref={drawerRef} className="lg:hidden border-t border-line px-4 pt-3 pb-5">
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {siteConfig.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-line/70 px-1 py-3 font-heading text-lg text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={demoWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-line-strong px-4 py-3 text-sm font-medium text-ink"
              >
                <WhatsAppIcon className="w-4 h-4 text-mint" />
                <span>Try the live demo on WhatsApp</span>
              </a>
              <Link
                href="/#pilot-form"
                onClick={() => setMobileOpen(false)}
                className="btn-emerald-glow inline-flex w-full items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold"
              >
                Start the free pilot
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
