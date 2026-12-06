type Props = { className?: string; light?: boolean };

/** Custom SVG mark: rising sun + lotus petals cradling an open book. */
export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Buddha Classes logo">
      <defs>
        <linearGradient id="bc-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB067" />
          <stop offset="1" stopColor="#FF7722" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill="#FF7722" />
      {/* sun rays */}
      <g stroke="#FFE3C7" strokeWidth="2.2" strokeLinecap="round">
        <line x1="32" y1="9" x2="32" y2="14" />
        <line x1="17" y1="15" x2="20.5" y2="18.5" />
        <line x1="47" y1="15" x2="43.5" y2="18.5" />
        <line x1="11" y1="28" x2="16" y2="28" />
        <line x1="53" y1="28" x2="48" y2="28" />
      </g>
      {/* rising sun */}
      <path d="M20 33a12 12 0 0 1 24 0Z" fill="#fff" />
      <circle cx="32" cy="27" r="1.8" fill="#FF7722" />
      {/* lotus petals */}
      <path d="M32 47c-4-3-6-7-6-11 3 1 5 3 6 6 1-3 3-5 6-6 0 4-2 8-6 11Z" fill="#FFE3C7" />
      {/* open book */}
      <path d="M13 37c6-2 13-1 19 3v12c-6-4-13-5-19-3Z" fill="#fff" />
      <path d="M51 37c-6-2-13-1-19 3v12c6-4 13-5 19-3Z" fill="#FFF1E4" />
      <path d="M32 40v12" stroke="#FF7722" strokeWidth="1.4" />
    </svg>
  );
}

export default function Logo({ className = "", light = false }: Props) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="leading-none">
        <span className={`block font-display text-xl font-extrabold tracking-wide ${light ? "text-white" : "text-navy"}`}>
          BUDDHA <span className={light ? "text-orange-300" : "text-saffron"}>CLASSES</span>
        </span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.2em] ${light ? "text-orange-100/80" : "text-slate-500"}`}>
          Harnaut · Nalanda
        </span>
      </span>
    </span>
  );
}
