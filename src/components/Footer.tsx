import React from "react";
import Link from "next/link";
import { MapPin, Mail, PhoneCall } from "lucide-react";
import { SovaDeskLogo } from "@/components/SovaDeskLogo";
import { WhatsAppIcon } from "@/components/ChannelIcons";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function Footer() {
  return (
    <footer className="relative bg-ground text-slate-400 border-t border-line">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Brand & Location */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block" aria-label="SovaDesk Home">
              <SovaDeskLogo variant="light" showBadge />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              {siteConfig.tagline}
            </p>
            <div className="space-y-2 pt-1 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-mint-deep shrink-0" strokeWidth={1.75} />
                <span>{siteConfig.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-mint-deep shrink-0" strokeWidth={1.75} />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-slate-300 hover:text-mint transition-colors"
                >
                  {siteConfig.whatsappDisplay} (live demo)
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-mint-deep shrink-0" strokeWidth={1.75} />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-mono text-slate-300 hover:text-mint transition-colors"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Product Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              Platform
            </p>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#pilot-form"
                  className="font-medium text-mint hover:text-mint-deep transition-colors"
                >
                  Start the free pilot →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Compliance */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              Legal
            </p>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-ink transition-colors"
                >
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-ink transition-colors"
                >
                  Terms of service
                </Link>
              </li>
            </ul>

            <div className="pt-3">
              <p className="text-xs text-slate-400 mb-2.5">Try the live demo</p>
              <div className="flex items-center gap-2.5">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Test SovaDesk on WhatsApp"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong text-slate-300 hover:text-mint transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-400">
            © 2026 {siteConfig.brandName}. Built in Karachi for dental &amp; aesthetic clinics.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <span className="inline-flex items-center gap-2">
              Built on the WhatsApp Business Platform
            </span>
            <span className="text-slate-400" aria-hidden="true">•</span>
            <span>No markup on Meta&apos;s WhatsApp fees</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
