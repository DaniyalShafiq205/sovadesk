export const siteConfig = {
  brandName: "SovaDesk",
  domain: "https://sovadesk.com",
  tagline:
    "24/7 WhatsApp, Instagram & Facebook Automated Receptionist for Dental & Aesthetic Clinics in Pakistan.",
  whatsappNumber: "+923222328575",
  whatsappDigits: "923222328575",
  whatsappDisplay: "+92 322 2328575",
  demoPreFillText:
    "Assalam-o-Alaikum, I want to test the SovaDesk clinic reception demo",
  email: "hello@sovadesk.com",
  location: "Karachi, Pakistan — Serving Clinics Nationwide",
  citiesServed: ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad"],
  socials: {
    instagram: "#instagram-coming-soon",
    facebook: "#facebook-coming-soon",
    linkedin: "#linkedin-coming-soon",
  },
  navLinks: [
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Live Demo", href: "/#live-demo" },
    { label: "ROI Calculator", href: "/#roi-calculator" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  roiDefaults: {
    monthlyInquiries: 150,
    avgTreatmentPKR: 15000,
    missedPercent: 25,
    conservativeConversionRate: 0.2,
    pilotMonthlyPKR: 12000,
    investmentRangeLabel: "PKR 12,000 – 18,000 / month",
  },
  pricing: {
    pilot: {
      name: "Pilot Plan",
      badge: null,
      pricePKR: "12,000",
      period: "/ mo",
      setupNote: "PKR 0 setup · 14-day free trial",
      description:
        "Ideal for single-branch dental & aesthetic clinics running paid social ads.",
      features: [
        "1 clinic branch, up to 5 staff logins",
        "Up to 1,000 active patients per month",
        "WhatsApp, Instagram and Facebook inquiries in one inbox",
        "Roman Urdu text and voice-note replies",
        "Google Calendar sync and live slot booking",
        "Medical questions go straight to your staff, never answered by the bot",
        "We set up your clinic's fees, timings and FAQs in 24 hours",
      ],
      ctaLabel: "Start the free pilot",
    },
    growth: {
      name: "Standard Growth",
      badge: null,
      pricePKR: "18,000",
      period: "/ mo",
      setupNote: "PKR 10,000 one-time setup",
      description:
        "Everything in the Pilot, plus reminders and follow-ups that bring patients back.",
      features: [
        "Everything in the Pilot Plan, plus:",
        "24-hour pre-visit reminders to reduce no-shows",
        "Post-visit Google review follow-up",
        "Priority rate-card and promo updates",
      ],
      ctaLabel: "Request the Growth plan",
    },
    enterprise: {
      name: "Multi-Branch / Chain",
      badge: null,
      pricePKR: "Custom",
      period: "",
      setupNote: "Tell us about your branches",
      description:
        "For clinics running more than one branch. We scope it together.",
      features: [
        "More than one clinic branch",
        "Doctor, specialty and shift routing across branches",
        "Setup tailored to how your branches work",
      ],
      ctaLabel: "Message us on WhatsApp",
    },
    metaPricingNote: {
      label: "See Meta's current WhatsApp Business pricing",
      url: "https://developers.facebook.com/docs/whatsapp/pricing",
    },
  },
} as const;

export function getWhatsAppUrl(customText?: string): string {
  const message = customText ?? siteConfig.demoPreFillText;
  return `https://wa.me/${siteConfig.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export function formatPKR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}
