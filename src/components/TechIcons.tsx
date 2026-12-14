import type { TechId } from "@/data/portfolio";

interface TechIconProps {
  id: TechId;
  className?: string;
}

export function TechIcon({ id, className = "w-6 h-6" }: TechIconProps) {
  switch (id) {
    case "html":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#E34F26"
            d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3zm14.3 5.9H8.8l.2 2.3h8.1l-.6 7.1-4.5 1.3-4.5-1.3-.3-3.5h2.2l.2 1.8 2.4.7 2.4-.7.3-3.1H7l-.6-6.8h11.1l-.2 2.2z"
          />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#1572B6"
            d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3zm14.1 6l-.3 2.2-5 2.1h4.8l-.5 5.4-4.1 1.2-4.1-1.2-.3-3.1h2.2l.2 1.5 2 .6 2-.6.2-2.2H7.4l-.2-2.1 5-2.1H6.9l-.2-2.1h10.4z"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <path
            fill="#111827"
            d="M10.4 16.7c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.1-.7c.2.4.5.6.9.6.4 0 .7-.2.7-.8v-4.2h1.4v4.1zm6.1.4c0 1.2-.9 1.7-2.2 1.7-1.1 0-1.9-.5-2.4-1.2l1.1-.7c.3.5.7.8 1.3.8.5 0 .9-.2.9-.5 0-.4-.3-.5-1.1-.8l-.4-.2c-1-.4-1.7-.9-1.7-2 0-1 .8-1.7 2-1.7.9 0 1.5.3 2 1l-1.1.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.2-.7.5 0 .4.2.5.9.8l.4.2c1.2.5 1.9 1 1.9 2.2z"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M11.6 12.1H9.4V18H7.8v-5.9H5.6v-1.4h6v1.4zm6.4 3.8c0 1.3-1 2.2-2.6 2.2-1.1 0-2-.4-2.5-1l.9-1.1c.5.4 1 .7 1.6.7.6 0 1-.3 1-.7 0-.4-.3-.6-1.1-.9l-.5-.2c-1.1-.4-1.8-.9-1.8-2.1 0-1.2 1-2 2.4-2 .9 0 1.7.3 2.2.8l-.8 1.1c-.4-.3-.9-.5-1.4-.5-.5 0-.8.2-.8.6 0 .4.3.6 1 .8l.5.2c1.3.5 1.9 1 1.9 2.2z"
          />
        </svg>
      );
    case "react":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.2" />
          <path
            fill="#FFFFFF"
            d="M8.5 16.5V7.8h1.4l5.9 7.8V7.8H17v8.7h-1.4l-5.8-7.7v7.7H8.5z"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#5FA04E"
            d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2zm0 2.3L5.3 8.1v7.8L12 19.7l6.7-3.8V8.1L12 4.3z"
          />
          <path
            fill="#5FA04E"
            d="M12 8.2c2.1 0 3.7 1.3 3.7 3.1 0 1.4-.8 2.4-2.1 2.8v1.5h-3.2v-1.5c-1.3-.4-2.1-1.4-2.1-2.8 0-1.8 1.6-3.1 3.7-3.1z"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2z"
          />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.4 11.1L12.9 2.6a1.3 1.3 0 00-1.8 0L9.3 4.4l2.3 2.3a1.6 1.6 0 012 2l2.2 2.2a1.6 1.6 0 11-1 1l-2.1-2.1v5.5a1.6 1.6 0 11-1.3-.1V9.5a1.6 1.6 0 01-.9-2.1L8.2 5.1 2.6 10.7a1.3 1.3 0 000 1.8l8.5 8.5a1.3 1.3 0 001.8 0l8.5-8.5a1.3 1.3 0 000-1.4z"
          />
        </svg>
      );
  }
}

export function GitHubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.4 9.4 0 0112 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0022 12.23C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

export function LinkedInIcon({
  className = "w-5 h-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
