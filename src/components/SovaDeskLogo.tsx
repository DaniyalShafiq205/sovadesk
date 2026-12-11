import React from "react";

interface SovaDeskLogoProps {
  variant?: "default" | "light";
  className?: string;
  showBadge?: boolean;
}

/** "Sova" means owl — the mark is an owl face that doubles as a chat bubble. */
export function SovaDeskMark({
  size = 34,
  tone = "dark",
}: {
  size?: number;
  tone?: "dark" | "light";
}) {
  // Dark ground: owl body in ink, eyes cut out in ground, nose in signal.
  const body = tone === "light" ? "#F2F0FF" : "#F2F0FF";
  const eyeBg = "#0A0818";
  const pupil = "#6C47FF";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* bubble body with ear tufts and a tail */}
      <path
        d="M6 8.2c0-1 1.1-1.5 1.9-.9l4.6 3.5C14.8 9.6 17.3 9 20 9s5.2.6 7.5 1.8l4.6-3.5c.8-.6 1.9-.1 1.9.9v14.6c0 6.4-5.8 11.4-13 11.4-1.7 0-3.3-.3-4.7-.8L8.6 36.5c-.7.5-1.6 0-1.6-.8v-8.1C6.4 25.9 6 24.4 6 22.8V8.2Z"
        fill={body}
      />
      <circle cx="14.2" cy="20" r="5" fill={eyeBg} />
      <circle cx="25.8" cy="20" r="5" fill={eyeBg} />
      <circle cx="15.2" cy="20.4" r="2.1" fill={pupil} />
      <circle cx="24.8" cy="20.4" r="2.1" fill={pupil} />
      <path d="M18.4 25.4h3.2L20 28.2l-1.6-2.8Z" fill="#A78BFA" />
    </svg>
  );
}

export function SovaDeskLogo({
  variant = "default",
  className = "",
  showBadge = false,
}: SovaDeskLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <SovaDeskMark size={34} tone={isLight ? "light" : "dark"} />
      <span className="flex items-center gap-2">
        <span
          className="font-heading text-[1.15rem] font-medium leading-none tracking-[-0.02em] text-ink"
        >
          Sova<span className="text-mint">Desk</span>
        </span>
        {showBadge && (
          <span
            className={`text-xs font-semibold uppercase tracking-[0.1em] px-1.5 py-0.5 rounded border ${
              isLight
                ? "text-mint border-white/25"
                : "text-mint border-mint/30"
            }`}
          >
            PK
          </span>
        )}
      </span>
    </span>
  );
}
