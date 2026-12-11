import React from "react";

interface IconProps {
  className?: string;
}

export function WhatsAppIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12.04 2C6.55 2 2.1 6.45 2.1 11.94C2.1 13.69 2.56 15.4 3.43 16.91L2 22.14L7.36 20.73C8.81 21.52 10.41 21.94 12.04 21.94C17.53 21.94 21.98 17.49 21.98 12C21.98 6.51 17.53 2 12.04 2Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.65 8.12C8.47 7.72 8.28 7.71 8.11 7.7C7.97 7.69 7.81 7.69 7.65 7.69C7.48 7.69 7.22 7.75 7 7.99C6.78 8.23 6.15 8.82 6.15 10.02C6.15 11.22 7.02 12.38 7.14 12.54C7.26 12.7 8.82 15.23 11.29 16.2C13.34 17.01 13.76 16.85 14.2 16.81C14.64 16.77 15.63 16.23 15.83 15.66C16.03 15.09 16.03 14.61 15.97 14.51C15.91 14.41 15.75 14.35 15.51 14.23C15.27 14.11 14.09 13.53 13.87 13.45C13.65 13.37 13.49 13.33 13.33 13.57C13.17 13.81 12.71 14.35 12.57 14.51C12.43 14.67 12.29 14.69 12.05 14.57C11.81 14.45 11.03 14.19 10.11 13.37C9.39 12.73 8.91 11.94 8.77 11.7C8.63 11.46 8.75 11.33 8.87 11.21C8.98 11.1 9.11 10.93 9.23 10.79C9.35 10.65 9.39 10.55 9.47 10.39C9.55 10.23 9.51 10.09 9.45 9.97C9.39 9.85 8.9 8.67 8.65 8.12Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5.2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M17 2.5H14.2C11.44 2.5 9.5 4.44 9.5 7.2V10H6.5V13.8H9.5V21.5H13.5V13.8H16.6L17.2 10H13.5V7.5C13.5 6.62 14.12 6.1 15.1 6.1H17V2.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2.75"
        y="2.75"
        width="18.5"
        height="18.5"
        rx="3.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M7.75 10.5V16.75M7.75 7.5V7.51M11.75 16.75V13.25C11.75 11.73 12.8 10.5 14.3 10.5C15.8 10.5 16.5 11.58 16.5 13.25V16.75M11.75 10.5V16.75"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
