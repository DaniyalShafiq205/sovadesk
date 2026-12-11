"use client";

import { useEffect } from "react";

/**
 * Progressive-enhancement scroll reveal. Marks the main content blocks of each
 * section, then fades them up as they enter the viewport. Without JS (or with
 * reduced motion) nothing is ever hidden.
 */
const SELECTOR = [
  "main section [data-reveal]",
  "main section h2",
  "main section h2 + p",
  "main section .grid > *",
  "main section details",
].join(",");

export function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const vh = window.innerHeight;
    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) => !el.closest("[data-no-reveal], #pilot-form") && el.getBoundingClientRect().top > vh * 0.9,
    );

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("rv-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    // Fallbacks so content can never stay hidden: a scroll/resize sweep for
    // anything the observer missed (very tall blocks, fast jumps), and a hard
    // reveal-all after a few seconds.
    const reveal = (el: HTMLElement) => {
      el.classList.add("rv-in");
      io.unobserve(el);
    };
    const sweep = () => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) reveal(el);
      });
    };
    window.addEventListener("scroll", sweep, { passive: true });
    window.addEventListener("resize", sweep);
    const timer = window.setTimeout(() => els.forEach(reveal), 6000);

    els.forEach((el) => {
      const sibs = el.parentElement ? Array.from(el.parentElement.children) : [];
      const i = Math.max(0, sibs.indexOf(el));
      el.style.setProperty("--rv-delay", `${Math.min(i, 4) * 90}ms`);
      el.classList.add("rv");
      io.observe(el);
    });

    return () => {
      io.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener("scroll", sweep);
      window.removeEventListener("resize", sweep);
    };
  }, []);

  return null;
}
