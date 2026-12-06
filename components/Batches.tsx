"use client";

import { useState } from "react";
import { BATCHES } from "@/lib/site";
import { ClockIcon } from "./Icons";

type Key = keyof typeof BATCHES;

const PROGRAMS = [
  {
    title: "Foundation Batch",
    classes: "Classes 1 – 4",
    badge: "Build the Base",
    points: ["Arithmetic & number sense", "Hindi & English grammar, reading", "Basic science & GK", "Puzzles & logical thinking"],
  },
  {
    title: "Entrance Target Batch",
    classes: "Classes 5 – 8",
    badge: "Crack the Exam",
    points: ["Full AISSEE / SAV / JNVST / RMS syllabus", "Weekly OMR-based mock tests", "Speed-maths & reasoning tricks", "Test analysis + parent updates"],
  },
];

export default function Batches() {
  const [active, setActive] = useState<Key>("morning");
  const batch = BATCHES[active];

  return (
    <section id="batches" className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Programs &amp; Batches</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">Right batch for every age</h2>
          <p className="mt-3 text-slate-600">
            Younger children build strong basics. Older students prepare for the entrance exam with regular tests.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PROGRAMS.map((p, i) => (
            <article key={p.title} className={`card relative overflow-hidden p-7 ${i === 1 ? "ring-2 ring-saffron" : ""}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-saffron">{p.classes}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold">{p.title}</h3>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${i === 1 ? "bg-saffron text-white" : "bg-orange-100 text-orange-700"}`}>
                  {p.badge}
                </span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-slate-700">
                    <span className="text-saffron">✦</span> {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">🌅 Morning</span>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 ring-1 ring-indigo-200">🌇 Evening</span>
              </div>
            </article>
          ))}
        </div>

        {/* Schedule toggle */}
        <div className="card mx-auto mt-10 max-w-3xl p-6 sm:p-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold">
              <ClockIcon className="h-5 w-5 text-saffron" /> Batch Schedule
            </h3>
            <div role="tablist" aria-label="Choose batch" className="inline-flex rounded-full bg-orange-50 p-1">
              {(Object.keys(BATCHES) as Key[]).map((k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={active === k}
                  onClick={() => setActive(k)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    active === k ? "bg-saffron text-white shadow" : "text-slate-600 hover:text-saffron"
                  }`}
                >
                  {BATCHES[k].icon} {BATCHES[k].label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-orange-100 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-4">Time</th>
                  <th className="py-3 pr-4">Group</th>
                  <th className="py-3">Focus</th>
                </tr>
              </thead>
              <tbody>
                {batch.rows.map((r) => (
                  <tr key={r.time} className="border-b border-orange-50 last:border-0">
                    <td className="py-3.5 pr-4 font-semibold whitespace-nowrap text-navy">{r.time}</td>
                    <td className="py-3.5 pr-4">{r.group}</td>
                    <td className="py-3.5 text-slate-600">{r.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-slate-500">Timings may change around school exams and holidays. Call to confirm a seat in your preferred batch.</p>
        </div>
      </div>
    </section>
  );
}
