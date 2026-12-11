---
name: SovaDesk
description: Night Desk: a deep indigo-black marketing site with a violet signal, lavender accents and a wide display face.
colors:
  ground: "#0A0818"
  surface: "#100D26"
  raised: "#17133A"
  line: "#2A2552"
  line-strong: "#3D3678"
  ink: "#F2F0FF"
  muted: "#A9A5C9"
  faint: "#8A85B0"
  signal: "#6C47FF"
  signal-deep: "#8466FF"
  lavender: "#A78BFA"
  lavender-deep: "#8F72F5"
  pink: "#F9A8D4"
  fuchsia: "#F0ABFC"
typography:
  display:
    fontFamily: "Unbounded, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 500
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 400
  label-data:
    fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 500
rounded:
  lg: "0.5rem"
  xl: "0.625rem"
  2xl: "0.875rem"
  card: "18px"
  pill: "999px"
spacing:
  container-x: "16px"
  card-pad: "28px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "#FFFFFF"
    rounded: "{rounded.lg}"
    padding: "14px 24px"
    typography: "{typography.body}"
  button-primary-hover:
    backgroundColor: "{colors.signal-deep}"
  button-secondary:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "14px 24px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "28px"
---

# Design System: SovaDesk

## Overview
**Creative North Star: "The Night Desk"**

The pitch is a reply at 10 PM, so the site lives at night. A deep indigo-black ground, a violet signal and lavender accent words, taken from a modern dark startup-platform direction. Surfaces step up by tone with soft violet-tinted gradients and 1px borders; the only saturated block on screen is the one action to take. The WhatsApp mockups are re-themed into the same violet world so they belong to the page.

It rejects green and orange accents, glass blur, 3D, robot icons, editorial serifs, and the look of a template.

**Key Characteristics:**
- Indigo-black ground, tonal surfaces, hairline borders, restrained violet glows.
- One violet action per view, always with white text on it.
- A wide extended display face for headlines; Outfit for everything else, including data.
- Lavender highlights the accent word in a headline and marks handled or online states.
- Fuchsia and pink mark medical handoff and warnings only.
- Motion is short and quiet and stops under reduced motion.

## Colors
Indigo-black neutrals with one violet signal, lavender accents and a fuchsia alert.

### Primary
- **Signal Violet** (#6C47FF): primary actions, selection, focus ring, slider fill. Hover #8466FF. Text on a violet fill is white.

### Secondary
- **Lavender** (#A78BFA) and **Lavender Deep** (#8F72F5): accent words in headlines, online and handled states, check icons, money results. Fills use dark text.
- **Fuchsia** (#F0ABFC) and **Pink** (#F9A8D4): medical handoff and warnings only.

### Neutral
- **Ground** (#0A0818) page; **Surface** (#100D26) bands and cards; **Raised** (#17133A) inputs, chips and mock UI.
- **Line** (#2A2552) and **Line Strong** (#3D3678) borders.
- **Ink** (#F2F0FF) text; **Muted** (#A9A5C9) body; **Faint** (#8A85B0) captions.
- Tailwind `slate`, `emerald`, `red` and `amber` are re-pointed into this family, so no green, orange or red can appear.

### Named Rules
**The One Violet Rule.** One violet action per view. Everything else is neutral or lavender.
**The Alert Reserve Rule.** Fuchsia and pink appear only for medical handoff and warnings.

## Typography
**Display Font:** Unbounded (wide, 500). **Body and Data Font:** Outfit. There is no monospace.

### Hierarchy
- **Display** (500, -0.02em, balanced wrap): hero and section headlines; sized down because the face is wide (hero ~3.4rem, h2 ~2.3rem at desktop).
- **Title** (h3 500; h4 Outfit 600): card titles.
- **Body** (Outfit, 16–18px, relaxed leading): paragraphs, max ~36rem.
- **Data** (Outfit with tabular figures): PKR amounts, times and status. Floor 12px.

## Layout
Single-page landing in a `max-w-7xl` container with 16/24/32px horizontal padding. Sections alternate Ground and Surface bands separated by hairlines. A soft violet radial glow sits at the top of the page; cards use 28–32px padding.

## Elevation & Depth
Depth is tone plus 1px borders, with restrained violet glows on the hero and the recommended plan. Hover lifts a card 3px and strengthens its border. No blur, no drop shadows at rest.

### Named Rules
**The Hairline Rule.** Separate with a 1px Line or a tonal step; glow is reserved for the hero and the one recommended plan.

## Shapes
8px buttons and inputs, 10–14px panels, 18px cards, full pills for chips and slider thumbs.

## Components
### Buttons
Primary: violet fill, white text, 8px radius, 14px/24px padding, faint top highlight; hover lighter violet with a soft violet glow, 1px lift, arrow slides 3px. Secondary: Ground fill, 1px Line Strong border, Ink text, hover Raised. Focus: 2px violet outline, 3px offset.

### Cards
Surface gradient (#151137 to #100D26), 1px Line border, 18px radius, 28px padding. Hover: Line Strong border, 3px lift.

### Inputs
Raised fill, 1px Line Strong border, Ink text, Faint placeholder, 16px on mobile; focus ring violet; errors in fuchsia with `role="alert"`.

### Navigation
Solid Ground bar with a hairline when scrolled; logo, five anchors, a secondary WhatsApp demo link and the primary pilot CTA (always visible, compact on mobile).

### Signature Components
- **Live Clinic Simulator:** a dark phone with violet-themed chat bubbles and a segmented scenario control.
- **ROI ledger:** ruled rows with tabular figures and a large lavender net figure.
- **Inbox table:** flat hairline table with quiet lavender and fuchsia status chips.

## Do's and Don'ts
### Do:
- **Do** use Ground (#0A0818), Surface (#100D26) and Ink (#F2F0FF); keep violet (#6C47FF) for the one action, with white text.
- **Do** highlight one accent word per headline in lavender (#A78BFA).
- **Do** set PKR amounts and times in Outfit with tabular figures.
- **Do** keep every animation behind `prefers-reduced-motion`.
### Don't:
- **Don't** use green, orange, yellow or red anywhere, including the WhatsApp mockups.
- **Don't** use blur, glass, 3D or drop shadows at rest.
- **Don't** use fuchsia or pink outside medical handoff and warnings.
- **Don't** put light surfaces on the page.
