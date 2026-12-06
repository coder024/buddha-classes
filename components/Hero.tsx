import { PhoneIcon, CheckIcon } from "./Icons";
import { telLink } from "@/lib/site";

function HeroIllustration() {
  return (
    <svg viewBox="0 0 480 420" className="h-auto w-full" role="img" aria-label="Illustration of young students celebrating success">
      <defs>
        <linearGradient id="h-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE7D1" />
          <stop offset="1" stopColor="#FFD2AE" />
        </linearGradient>
        <linearGradient id="h-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB067" />
          <stop offset="1" stopColor="#FF7722" />
        </linearGradient>
      </defs>
      <circle cx="240" cy="210" r="200" fill="url(#h-bg)" />
      {/* rotating rays */}
      <g className="animate-rays" style={{ transformOrigin: "240px 170px" }}>
        {Array.from({ length: 16 }).map((_, i) => (
          <rect key={i} x="237" y="20" width="6" height="40" rx="3" fill="#FFB067" opacity="0.45" transform={`rotate(${i * 22.5} 240 170)`} />
        ))}
      </g>
      <circle cx="240" cy="170" r="72" fill="url(#h-sun)" />

      {/* podium/books */}
      <rect x="110" y="330" width="260" height="22" rx="6" fill="#1E293B" />
      <rect x="130" y="312" width="220" height="20" rx="5" fill="#F97316" />
      <rect x="150" y="296" width="180" height="18" rx="5" fill="#fff" stroke="#FDBA74" strokeWidth="2" />

      {/* Student left — with book */}
      <g>
        <circle cx="150" cy="208" r="22" fill="#8D5524" />
        <path d="M128 202c2-16 40-18 44 0-6-6-38-6-44 0Z" fill="#1E293B" />
        <path d="M122 296c0-38 12-60 28-60s28 22 28 60Z" fill="#fff" stroke="#FDBA74" strokeWidth="2" />
        <rect x="132" y="252" width="36" height="26" rx="3" fill="#FF7722" />
        <path d="M150 252v26" stroke="#fff" strokeWidth="2" />
      </g>

      {/* Student center — cadet cap, arms raised */}
      <g className="animate-floaty">
        <path d="M206 200 l-22 -58" stroke="#A0662F" strokeWidth="11" strokeLinecap="round" />
        <path d="M274 200 l22 -58" stroke="#A0662F" strokeWidth="11" strokeLinecap="round" />
        <circle cx="240" cy="176" r="26" fill="#A0662F" />
        <rect x="210" y="146" width="60" height="14" rx="5" fill="#1E293B" />
        <ellipse cx="240" cy="146" rx="28" ry="9" fill="#334155" />
        <circle cx="240" cy="146" r="5" fill="#FBBF24" />
        <path d="M202 296c0-50 16-92 38-92s38 42 38 92Z" fill="#FF7722" />
        <path d="M240 210v86" stroke="#fff" strokeWidth="3" />
        <circle cx="178" cy="136" r="9" fill="#FBBF24" />
      </g>

      {/* Student right — trophy */}
      <g>
        <circle cx="330" cy="208" r="22" fill="#C68642" />
        <path d="M308 206c0-20 44-20 44 0 0-6-10-14-22-14s-22 8-22 14Z" fill="#1E293B" />
        <path d="M302 296c0-38 12-60 28-60s28 22 28 60Z" fill="#fff" stroke="#FDBA74" strokeWidth="2" />
        <path d="M352 238h22v10c0 10-6 16-11 16s-11-6-11-16Z" fill="#FBBF24" />
        <rect x="358" y="264" width="10" height="10" fill="#F59E0B" />
        <rect x="352" y="274" width="22" height="6" rx="2" fill="#B45309" />
      </g>

      {/* stars */}
      {[
        [90, 120], [400, 110], [70, 260], [420, 250],
      ].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y})`} d="M0-10 3-3 10-3 4 2 6 10 0 5-6 10-4 2-10-3-3-3Z" fill="#FF7722" opacity="0.8" />
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-28 pb-16 sm:pt-32 lg:pb-24">
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-orange-100 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-amber-50 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <span className="section-eyebrow">Admissions Open · Class 1 to 8</span>
          <h1 className="mt-5 font-display text-4xl leading-[1.1] font-extrabold text-navy sm:text-5xl lg:text-6xl">
            Shaping Future <span className="text-gradient">Cadets</span> &amp; <span className="text-gradient">Scholars</span> of Bihar
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600">
            Focused coaching in Harnaut for <strong className="text-navy">Sainik School (AISSEE)</strong>,{" "}
            <strong className="text-navy">Simultala Awasiya Vidyalaya</strong>, <strong className="text-navy">Navodaya (JNVST)</strong>{" "}
            and <strong className="text-navy">RMS</strong> entrance exams, starting with strong basics from Class 1.
          </p>

          <ul className="mt-6 grid gap-2 text-sm font-medium text-slate-700 sm:grid-cols-2">
            {["Weekly OMR mock tests", "Bilingual teaching: Hindi & English", "Small batches, personal attention", "Morning & Evening batches"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-orange-100 text-saffron">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#admission" className="btn btn-primary text-base">
              Book a Free Demo Class →
            </a>
            <a href={telLink} className="btn btn-outline text-base">
              <PhoneIcon /> Call Now: 72070533377
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <HeroIllustration />
          <div className="absolute top-6 -left-2 rounded-2xl bg-white px-4 py-3 shadow-xl sm:left-0">
            <p className="text-2xl font-extrabold text-saffron">50+</p>
            <p className="text-xs font-semibold text-slate-500">Active Students</p>
          </div>
          <div className="absolute right-0 bottom-10 rounded-2xl bg-navy px-4 py-3 text-white shadow-xl">
            <p className="text-sm font-bold">🎯 AISSEE · SAV · JNVST · RMS</p>
            <p className="text-xs text-orange-200">Entrance-focused curriculum</p>
          </div>
        </div>
      </div>
    </section>
  );
}
