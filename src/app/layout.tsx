import type { Metadata } from "next";
import { Unbounded, Outfit } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const display = Unbounded({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default:
      "SovaDesk — 24/7 WhatsApp & Instagram Receptionist for Clinics in Pakistan",
    template: "%s | SovaDesk",
  },
  description:
    "Stop losing paid ad patients at 10 PM. SovaDesk replies to WhatsApp, Instagram, and Facebook inquiries in 5 seconds — including Roman Urdu voice notes — books confirmed slots, and silently hands off medical emergencies to your staff.",
  keywords: [
    "Dental clinic WhatsApp automation Pakistan",
    "Aesthetic clinic receptionist software Karachi Lahore Islamabad",
    "Roman Urdu voice note clinic bot",
    "Clinic appointment booking WhatsApp Pakistan",
    "SovaDesk",
    "Dermatology clinic Instagram DM lead capture",
  ],
  authors: [{ name: siteConfig.brandName }],
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: siteConfig.domain,
    siteName: siteConfig.brandName,
    title: "SovaDesk — Stop Losing Paid Ad Patients at 10 PM",
    description:
      "24/7 WhatsApp, Instagram & Facebook Automated Receptionist built exclusively for Dental & Aesthetic Clinics in Pakistan. Understands Roman Urdu voice notes with strict medical guardrails.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SovaDesk — 24/7 Automated Receptionist for Pakistani Clinics",
    description:
      "Replies in 5 seconds on WhatsApp, Instagram & Facebook — including Roman Urdu voice notes — with deterministic medical safety handoffs.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} antialiased`}
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col bg-ground text-ink">
        {children}
      </body>
    </html>
  );
}
