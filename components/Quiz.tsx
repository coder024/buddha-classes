"use client";

import { useState } from "react";

type Q = { tag: string; q: string; options: string[]; answer: number; explain: string };

const QUESTIONS: Q[] = [
  {
    tag: "🧮 Maths",
    q: "A shopkeeper buys a pen for ₹40 and sells it for ₹50. What is his profit percentage?",
    options: ["10%", "20%", "25%", "50%"],
    answer: 2,
    explain: "Profit = ₹10. Profit % = (10 ÷ 40) × 100 = 25%. Always divide by the cost price!",
  },
  {
    tag: "🔬 Science / GK",
    q: "Which gas do plants take in from the air to make their food?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: 2,
    explain: "Plants use carbon dioxide, water and sunlight to make food (photosynthesis) and release oxygen.",
  },
  {
    tag: "🧠 Reasoning",
    q: "Find the next number in the series: 2, 6, 12, 20, 30, ?",
    options: ["36", "40", "42", "44"],
    answer: 2,
    explain: "The gaps are +4, +6, +8, +10, so the next gap is +12. 30 + 12 = 42.",
  },
];

export default function Quiz() {
  const [answers, setAnswers] = useState<(number | null)[]>(QUESTIONS.map(() => null));
  const score = answers.filter((a, i) => a === QUESTIONS[i].answer).length;
  const done = answers.every((a) => a !== null);

  const pick = (qi: number, oi: number) =>
    setAnswers((prev) => (prev[qi] !== null ? prev : prev.map((a, i) => (i === qi ? oi : a))));

  return (
    <section id="quiz" className="relative overflow-hidden bg-navy py-20 text-white">
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-saffron/20 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold tracking-[0.14em] text-orange-300 uppercase">
            Mini Brain-Teaser
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">Are you entrance-ready? Try 3 questions!</h2>
          <p className="mt-3 text-slate-300">Click an answer to see if you got it right. No sign-up needed.</p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {QUESTIONS.map((q, qi) => {
            const chosen = answers[qi];
            return (
              <div key={qi} className="flex flex-col rounded-2xl bg-white p-5 text-navy shadow-xl">
                <span className="self-start rounded-full bg-orange-100 px-2.5 py-1 text-xs font-bold text-orange-800">
                  Q{qi + 1} · {q.tag}
                </span>
                <p className="mt-3 font-semibold">{q.q}</p>
                <div className="mt-4 grid gap-2">
                  {q.options.map((opt, oi) => {
                    const isCorrect = oi === q.answer;
                    const isChosen = chosen === oi;
                    let cls = "border-slate-200 hover:border-saffron hover:bg-orange-50";
                    if (chosen !== null) {
                      if (isCorrect) cls = "border-green-500 bg-green-50 text-green-800";
                      else if (isChosen) cls = "border-red-400 bg-red-50 text-red-700";
                      else cls = "border-slate-200 opacity-60";
                    }
                    return (
                      <button
                        key={oi}
                        disabled={chosen !== null}
                        onClick={() => pick(qi, oi)}
                        className={`flex items-center justify-between rounded-xl border-2 px-3.5 py-2.5 text-left text-sm font-medium transition ${cls}`}
                      >
                        <span>
                          <span className="mr-2 font-bold text-slate-400">{String.fromCharCode(65 + oi)}.</span>
                          {opt}
                        </span>
                        {chosen !== null && isCorrect && <span aria-label="correct">✅</span>}
                        {isChosen && !isCorrect && <span aria-label="wrong">❌</span>}
                      </button>
                    );
                  })}
                </div>
                {chosen !== null && (
                  <p className={`mt-4 rounded-xl p-3 text-sm ${chosen === q.answer ? "bg-green-50 text-green-900" : "bg-orange-50 text-orange-900"}`} aria-live="polite">
                    <strong>{chosen === q.answer ? "Shabash! Correct. " : "Not quite. "}</strong>
                    {q.explain}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center" aria-live="polite">
          {done ? (
            <div className="mx-auto max-w-md rounded-2xl bg-white/10 p-6">
              <p className="font-display text-4xl font-extrabold text-orange-300">{score} / 3</p>
              <p className="mt-1 text-slate-200">
                {score === 3 ? "Excellent! You have a sharp mind. Let's make it exam-ready." : "Good try! With the right practice you'll be cracking these in seconds."}
              </p>
              <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
                <a href="#admission" className="btn btn-primary">Book Free Demo</a>
                <button onClick={() => setAnswers(QUESTIONS.map(() => null))} className="btn border-2 border-white/40 text-white hover:bg-white/10">
                  Try Again
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-400">Answered {answers.filter((a) => a !== null).length} of 3</p>
          )}
        </div>
      </div>
    </section>
  );
}
