import { ImageResponse } from "next/og";

export const alt =
  "SovaDesk — 24/7 Automated Receptionist for Dental & Aesthetic Clinics in Pakistan";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          backgroundColor: "#0A0818",
          backgroundImage: "radial-gradient(700px 420px at 90% -5%, rgba(108,71,255,0.45), rgba(10,8,24,0))",
          color: "#F2F0FF",
          fontFamily: "sans-serif",
          border: "1px solid #2A2552",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg width="58" height="58" viewBox="0 0 40 40">
              <path
                d="M6 8.2c0-1 1.1-1.5 1.9-.9l4.6 3.5C14.8 9.6 17.3 9 20 9s5.2.6 7.5 1.8l4.6-3.5c.8-.6 1.9-.1 1.9.9v14.6c0 6.4-5.8 11.4-13 11.4-1.7 0-3.3-.3-4.7-.8L8.6 36.5c-.7.5-1.6 0-1.6-.8v-8.1C6.4 25.9 6 24.4 6 22.8V8.2Z"
                fill="#F2F0FF"
              />
              <circle cx="14.2" cy="20" r="5" fill="#0A0818" />
              <circle cx="25.8" cy="20" r="5" fill="#0A0818" />
              <circle cx="15.2" cy="20.4" r="2.1" fill="#6C47FF" />
              <circle cx="24.8" cy="20.4" r="2.1" fill="#6C47FF" />
              <path d="M18.4 25.4h3.2L20 28.2l-1.6-2.8Z" fill="#A78BFA" />
            </svg>
            <div
              style={{
                display: "flex",
                fontSize: "38px",
                fontWeight: 800,
                letterSpacing: "-0.03em",
              }}
            >
              <span>Sova</span>
              <span style={{ color: "#A78BFA" }}>Desk</span>
            </div>
          </div>
          <div
            style={{
              backgroundColor: "transparent",
              border: "1px solid #3D3678",
              color: "#A9A5C9",
              padding: "10px 22px",
              borderRadius: "8px",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            Dental &amp; Aesthetic Clinics • Pakistan
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#F2F0FF",
            }}
          >
            <span>Stop losing paid-ad patients at</span>
            <span style={{ color: "#A78BFA", marginLeft: "14px" }}>10 PM.</span>
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.45,
              color: "#A9A5C9",
            }}
          >
            Replies to WhatsApp, Instagram &amp; Facebook inquiries in 5 seconds
            — including Roman Urdu voice notes — with deterministic medical
            guardrails.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #2A2552",
            paddingTop: "26px",
            fontSize: "22px",
            color: "#A9A5C9",
          }}
        >
          <div style={{ display: "flex", gap: "28px" }}>
            <span>• 5-Second Reply</span>
            <span>• Roman Urdu Voice Notes</span>
            <span>• Medical Safety Guardrails</span>
          </div>
          <div style={{ color: "#A78BFA", fontWeight: 700 }}>
            14-Day Free Pilot
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
