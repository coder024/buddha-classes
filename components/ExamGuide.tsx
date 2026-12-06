"use client";

import { useState } from "react";

type Subject = { name: string; detail: string; weight?: string };
type Exam = {
  id: string;
  tab: string;
  title: string;
  target: string;
  subjects: Subject[];
  highlights: string[];
};

const EXAMS: Exam[] = [
  {
    id: "sainik",
    tab: "Sainik School (AISSEE)",
    title: "All India Sainik Schools Entrance Exam",
    target: "Admission to Class 6 & Class 9",
    subjects: [
      { name: "Mathematics", weight: "Highest weightage", detail: "Number System, Fractions, Geometry, Mensuration, Profit & Loss" },
      { name: "Intelligence / Mental Ability", detail: "Analogies, Patterns, Series, Spatial Reasoning" },
      { name: "General Knowledge", detail: "Indian History, Geography, Science, Current Affairs" },
      { name: "Language", detail: "English / Hindi comprehension & grammar" },
    ],
    highlights: ["Weekly OMR-based mock tests", "Speed-maths tricks", "Physical & medical fitness awareness"],
  },
  {
    id: "simultala",
    tab: "Simultala (SAV)",
    title: "Simultala Awasiya Vidyalaya, Bihar",
    target: "Class 6 admission · Prelims + Mains pattern",
    subjects: [
      { name: "Mathematics", weight: "40 Qs", detail: "Arithmetic, fractions, geometry, word problems" },
      { name: "Hindi", weight: "30 Qs", detail: "Grammar, comprehension, vocabulary" },
      { name: "English", weight: "30 Qs", detail: "Grammar, comprehension, vocabulary" },
      { name: "Science", weight: "25 Qs", detail: "Everyday science, plants, animals, human body" },
      { name: "Social Science", weight: "25 Qs", detail: "History, geography, civics with Bihar focus" },
      { name: "Mental Ability (Mains)", detail: "Reasoning, series, coding-decoding" },
    ],
    highlights: ["Teaching in both English & Hindi", "Bihar-specific GK", "Step-by-step Prelims → Mains preparation"],
  },
  {
    id: "foundation",
    tab: "Foundation (Class 1–5)",
    title: "Foundation Batches",
    target: "Classes 1 to 5 · Early start for Class 6 entrance",
    subjects: [
      { name: "Arithmetic", detail: "Tables, mental maths, number sense, basic geometry" },
      { name: "English & Hindi Grammar", detail: "Reading, writing, sentence building, vocabulary" },
      { name: "General Science", detail: "Curiosity-led concepts from the world around us" },
      { name: "Logical Thinking", detail: "Puzzles, patterns, odd-one-out, early reasoning" },
    ],
    highlights: ["Strong fundamentals, less pressure later", "Fun, activity-based learning", "Smooth step into entrance prep at Class 5"],
  },
];

export default function ExamGuide() {
  const [active, setActive] = useState(EXAMS[0].id);
  const exam = EXAMS.find((e) => e.id === active)!;

  return (
    <section id="exams" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Exam Guide</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">What we cover, exam by exam</h2>
          <p className="mt-3 text-slate-600">
            Navodaya (JNVST) and RMS preparation is part of our entrance programme too, since they test the same core skills.
          </p>
        </div>

        <div role="tablist" aria-label="Exams" className="mt-10 flex flex-wrap justify-center gap-2">
          {EXAMS.map((e) => (
            <button
              key={e.id}
              role="tab"
              id={`tab-${e.id}`}
              aria-selected={active === e.id}
              aria-controls={`panel-${e.id}`}
              onClick={() => setActive(e.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                active === e.id ? "bg-navy text-white shadow-lg" : "bg-orange-50 text-slate-700 hover:bg-orange-100"
              }`}
            >
              {e.tab}
            </button>
          ))}
        </div>

        <div id={`panel-${exam.id}`} role="tabpanel" aria-labelledby={`tab-${exam.id}`} className="card mt-8 grid gap-8 p-6 sm:p-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl font-bold">{exam.title}</h3>
            <p className="mt-1 font-semibold text-saffron">{exam.target}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {exam.subjects.map((s) => (
                <div key={s.name} className="rounded-xl border border-orange-100 bg-cream p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold">{s.name}</h4>
                    {s.weight && <span className="rounded-full bg-saffron px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap text-white">{s.weight}</span>}
                  </div>
                  <p className="mt-1.5 text-sm text-slate-600">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="rounded-2xl bg-navy p-6 text-white">
            <p className="text-xs font-bold tracking-widest text-orange-300 uppercase">How we prepare</p>
            <ul className="mt-4 space-y-3">
              {exam.highlights.map((h) => (
                <li key={h} className="flex gap-2.5">
                  <span className="mt-0.5 text-orange-400">★</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl bg-white/10 p-4 text-sm text-orange-50">
              <strong className="text-white">Why start early?</strong> Entrance papers reward speed and accuracy. Children who build basics from Class 1–4
              go into Class 5 prep confident instead of cramming.
            </div>
            <a href="#admission" className="btn btn-primary mt-6 w-full">
              Enquire for this batch
            </a>
          </aside>
        </div>
        <p className="mt-4 text-center text-xs text-slate-500">
          Exam patterns can change each year. Always check the latest official notification.
        </p>
      </div>
    </section>
  );
}
