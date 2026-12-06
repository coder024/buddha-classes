"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useState } from "react";

// 📷 Replace these placeholder SVGs with real photos in /public/images/ (JPG/WebP, ~1200px wide).
const PHOTOS = [
  { src: "/images/gallery-classroom.svg", title: "Classroom Sessions", caption: "Interactive daily lessons in small batches" },
  { src: "/images/gallery-omr.svg", title: "Weekly OMR Mock Tests", caption: "Real exam pattern, timed practice every week" },
  { src: "/images/gallery-doubt.svg", title: "Doubt-Clearing Counter", caption: "One-on-one help after every class" },
  { src: "/images/gallery-achievers.svg", title: "Student Achievements", caption: "Celebrating our selections and toppers" },
  { src: "/images/gallery-foundation.svg", title: "Foundation Activities", caption: "Learning through puzzles and games for Class 1–4" },
  { src: "/images/gallery-parents.svg", title: "Parent–Teacher Meets", caption: "Regular progress updates for every family" },
];

export default function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);
  const close = useCallback(() => setIdx(null), []);
  const step = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + PHOTOS.length) % PHOTOS.length)), []);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [idx, close, step]);

  return (
    <section id="gallery" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Classroom Life</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">A day at Buddha Classes</h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {PHOTOS.map((p, i) => (
            <button
              key={p.src}
              onClick={() => setIdx(i)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl text-left shadow-md focus-visible:ring-4 focus-visible:ring-orange-300"
              aria-label={`Open photo: ${p.title}`}
            >
              <img src={p.src} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-4 pt-10">
                <span className="block font-semibold text-white">{p.title}</span>
                <span className="hidden text-xs text-orange-100 sm:block">{p.caption}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {idx !== null && (
        <div role="dialog" aria-modal="true" aria-label={PHOTOS[idx].title} className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/90 p-4" onClick={close}>
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img src={PHOTOS[idx].src} alt={PHOTOS[idx].title} className="max-h-[75vh] w-full rounded-2xl bg-white object-contain" />
            <div className="mt-3 text-center text-white">
              <p className="font-display text-xl font-bold">{PHOTOS[idx].title}</p>
              <p className="text-sm text-orange-100">{PHOTOS[idx].caption}</p>
            </div>
            <button onClick={close} aria-label="Close" className="absolute -top-3 -right-3 grid h-10 w-10 place-items-center rounded-full bg-saffron text-xl font-bold text-white shadow-lg">
              ×
            </button>
            <button onClick={() => step(-1)} aria-label="Previous photo" className="absolute top-1/2 left-2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-2xl text-navy shadow">
              ‹
            </button>
            <button onClick={() => step(1)} aria-label="Next photo" className="absolute top-1/2 right-2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-2xl text-navy shadow">
              ›
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
