import { useId } from "react";

export default function BrandLogo({ className = "" }) {
  const uid = useId().replace(/:/g, "");
  const kMainId = `${uid}-k-main`;
  const kLegId = `${uid}-k-leg`;
  const ringLowId = `${uid}-ring-low`;
  const ringHighId = `${uid}-ring-high`;

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Flat Orbital K Brandmark */}
      <svg
        viewBox="0 0 108 94"
        fill="none"
        aria-hidden="true"
        className="h-8 w-auto shrink-0 sm:h-9"
      >
        {/* Lower-left orbital swoosh */}
        <path
          d="M30 39 C10 56, 4 74, 16 83 C26 90, 48 82, 66 67 C46 77, 26 82, 20 75 C14 68, 19 54, 30 41 Z"
          fill={`url(#${ringLowId})`}
        />
        {/* Upper-right orbital swoosh */}
        <path
          d="M78 30 C90 19, 98 11, 95 7 C90 2, 74 8, 55 20 C73 12, 87 10, 89 14 C91 18, 86 25, 76 32 Z"
          fill={`url(#${ringHighId})`}
        />

        {/* K Stem */}
        <path d="M32 23 L46 9 L46 53 L32 67 Z" fill={`url(#${kMainId})`} />
        {/* K Upper Wing */}
        <path d="M26 78 L72 32 L90 32 L54 64 Z" fill={`url(#${kMainId})`} />
        {/* K Lower Leg */}
        <path d="M57 67 L73 53 L98 82 L76 82 Z" fill={`url(#${kLegId})`} />

        {/* Orbital Tip Node */}
        <circle cx="94" cy="11" r="5.5" fill="#22D3EE" opacity="0.32" />
        <circle cx="94" cy="11" r="3" fill="#FFFFFF" className="dark:fill-white fill-sky-600" />

        <defs>
          <linearGradient id={kMainId} x1="26" y1="9" x2="90" y2="78" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00F5FF" />
            <stop offset="0.55" stopColor="#0EA5E9" />
            <stop offset="1" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id={kLegId} x1="57" y1="53" x2="98" y2="82" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id={ringLowId} x1="10" y1="40" x2="66" y2="84" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00F0FF" />
            <stop offset="1" stopColor="#4F46E5" />
          </linearGradient>
          <linearGradient id={ringHighId} x1="55" y1="20" x2="95" y2="7" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#00F5FF" />
          </linearGradient>
        </defs>
      </svg>

      {/* Wordmark + Subtitle */}
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-[0.04em] text-ink sm:text-[19px]">
          kris
        </span>
        <span className="mt-1 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-muted sm:text-[8.5px]">
          Full-Stack <span className="text-accent">Dev</span>
        </span>
      </span>
    </span>
  );
}