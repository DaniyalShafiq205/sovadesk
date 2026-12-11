# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Owners, dentists, and dermatologists of dental and aesthetic clinics in Pakistan (Karachi, Lahore, Islamabad, plus Rawalpindi and Faisalabad), often on mobile over 4G. They run paid social ads and are deciding whether to start the 14-day free pilot. Secondary: clinic managers and receptionists.

## Product Purpose
SovaDesk is a 24/7 automated receptionist for WhatsApp, Instagram, and Facebook inquiries. It replies in about 5 seconds, books appointments, and hands medical emergencies to staff. The site is the marketing and conversion site; success is pilot sign-ups and live WhatsApp demo tests.

## Positioning
Built only for Pakistani dental and aesthetic clinics. Understands Roman Urdu text and voice notes, gives zero medical advice (deterministic medical handoff with silent bot pause), no Meta markup, done-for-you setup in 24 hours. Pitched as cash recovery from missed ad leads, not as "AI".

## Operating Context
Visitors evaluate on phones, in a market skeptical of generic AI pitches. The live demo path is a WhatsApp number (+92 322 2328575) with a pre-filled message. Legal pages (/privacy, /terms) exist for Meta Business Verification. Overnight, a medical message is held for staff and seen when the clinic opens (confirmed by the founder); the site must not imply staff are on duty at night.

## Capabilities and Constraints
- Next.js App Router site, Tailwind v4, framer-motion, lucide-react; deployed on Vercel (static/edge-safe, no server-only deps).
- All editable business info (contact, WhatsApp, pricing, ROI defaults) lives in `src/config/site.ts`.
- Pricing in PKR: Pilot 12,000/mo, Growth 18,000/mo + 10,000 setup, Multi-Branch custom.
- Social links are placeholders; email is a placeholder.
- Must respect `prefers-reduced-motion`.

## Brand Commitments
Name SovaDesk with a custom SVG logo component. Copy avoids "AI agent", "LLM", and synergy buzzwords. The confirmed visual direction (chosen by the founder from a Dribbble "Modern Dark UI" reference) is a dark indigo-black site with a violet signal and lavender accents; this supersedes the earlier master-prompt ban on purple/indigo. Still binding: no 3D/WebGL, no neon glow orbs, no robot/brain icons, no green or orange accents. Keep the hero glow subtle.

## Evidence on Hand
No real testimonials, case studies, clinic logos, or measured stats yet. Never fabricate them. Images in `public/images` are illustrative placeholders; ROI figures are labeled conservative estimates from config defaults.

## Product Principles
- Lead with recovered revenue and response speed, not technology.
- Medical safety is a visible promise: the bot never gives medical advice.
- Zero fake claims; every number is traceable to config or labeled as an estimate.
- Fast and legible on mid-range phones over 4G.
- Local fluency (Roman Urdu, PKR, WhatsApp-first) signals trust.

## Accessibility & Inclusion
Reduced-motion support required. Bilingual Roman Urdu/English content should stay readable at small sizes.
