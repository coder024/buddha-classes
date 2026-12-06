"use client";

import { useState } from "react";
import { SITE, waLink, telLink } from "@/lib/site";
import { WhatsAppIcon, PhoneIcon } from "./Icons";

const CLASSES = Array.from({ length: 8 }, (_, i) => `Class ${i + 1}`);
const EXAMS = ["Sainik School (AISSEE)", "Simultala (SAV)", "Navodaya (JNVST)", "RMS", "Foundation Batch"];
const BATCH_OPTS = ["Morning", "Evening"];

type Form = { parent: string; student: string; phone: string; cls: string; exam: string; batch: string; demo: boolean };

export default function AdmissionForm() {
  const [f, setF] = useState<Form>({ parent: "", student: "", phone: "", cls: "", exam: "", batch: "Morning", demo: true });
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"" | "sending" | "sent">("");

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));

  const message = () =>
    [
      "🙏 *New Admission Enquiry — Buddha Classes*",
      `👤 Parent: ${f.parent}`,
      `🧒 Student: ${f.student}`,
      `📞 Phone: ${f.phone}`,
      `🏫 Current Class: ${f.cls}`,
      `🎯 Target Exam: ${f.exam}`,
      `🕒 Preferred Batch: ${f.batch}`,
      f.demo ? "✅ Would like a FREE demo class" : "",
    ]
      .filter(Boolean)
      .join("\n");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.parent.trim() || !f.student.trim() || !f.cls || !f.exam) return setError("Please fill in all the required fields.");
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, "").slice(-10))) return setError("Please enter a valid 10-digit mobile number.");
    setError("");

    // Optional email backup via Formspree/Getform (set SITE.formEndpoint).
    if (SITE.formEndpoint) {
      setStatus("sending");
      try {
        await fetch(SITE.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(f),
        });
      } catch {
        /* WhatsApp still opens below */
      }
    }
    setStatus("sent");
    window.open(waLink(message()), "_blank", "noopener");
  };

  const input = "w-full rounded-xl border-2 border-orange-100 bg-white px-4 py-3 text-navy outline-none transition focus:border-saffron";
  const label = "mb-1.5 block text-sm font-semibold text-navy";

  return (
    <section id="admission" className="bg-cream py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <span className="section-eyebrow">Admission Enquiry</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">Book a FREE demo class</h2>
          <p className="mt-3 text-slate-600">
            Fill in the form and we'll get a ready-made WhatsApp message to send us. We usually reply within a few hours.
          </p>
          <div className="mt-8 space-y-4">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-4 p-5 transition hover:ring-2 hover:ring-green-400">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-green-500 text-white">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-sm text-slate-500">WhatsApp us directly</span>
                <span className="font-bold">{SITE.phoneDisplay}</span>
              </span>
            </a>
            <a href={telLink} className="card flex items-center gap-4 p-5 transition hover:ring-2 hover:ring-saffron">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-saffron text-white">
                <PhoneIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-sm text-slate-500">Prefer to talk? Call now</span>
                <span className="font-bold">{SITE.phoneDisplay}</span>
              </span>
            </a>
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate className="card p-6 sm:p-8 lg:col-span-3">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="parent" className={label}>Parent&apos;s Name *</label>
              <input id="parent" className={input} value={f.parent} onChange={(e) => set("parent", e.target.value)} autoComplete="name" />
            </div>
            <div>
              <label htmlFor="student" className={label}>Student&apos;s Name *</label>
              <input id="student" className={input} value={f.student} onChange={(e) => set("student", e.target.value)} />
            </div>
            <div>
              <label htmlFor="phone" className={label}>Mobile Number *</label>
              <input id="phone" type="tel" inputMode="numeric" placeholder="10-digit mobile" className={input} value={f.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" />
            </div>
            <div>
              <label htmlFor="cls" className={label}>Student&apos;s Current Class *</label>
              <select id="cls" className={input} value={f.cls} onChange={(e) => set("cls", e.target.value)}>
                <option value="">Select class</option>
                {CLASSES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="exam" className={label}>Target Exam *</label>
              <select id="exam" className={input} value={f.exam} onChange={(e) => set("exam", e.target.value)}>
                <option value="">Select exam / programme</option>
                {EXAMS.map((x) => <option key={x}>{x}</option>)}
              </select>
            </div>
            <fieldset className="sm:col-span-2">
              <legend className={label}>Preferred Batch</legend>
              <div className="grid grid-cols-2 gap-3">
                {BATCH_OPTS.map((b) => (
                  <label key={b} className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 font-semibold transition ${f.batch === b ? "border-saffron bg-orange-50 text-saffron" : "border-orange-100 text-slate-600"}`}>
                    <input type="radio" name="batch" value={b} checked={f.batch === b} onChange={() => set("batch", b)} className="sr-only" />
                    {b === "Morning" ? "🌅" : "🌇"} {b}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="flex items-center gap-3 text-sm font-medium sm:col-span-2">
              <input type="checkbox" checked={f.demo} onChange={(e) => set("demo", e.target.checked)} className="h-5 w-5 accent-saffron" />
              I&apos;d like to attend a free demo class first
            </label>
          </div>

          {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">{error}</p>}
          {status === "sent" && (
            <p role="status" className="mt-4 rounded-lg bg-green-50 px-4 py-2.5 text-sm font-medium text-green-800">
              WhatsApp should open with your message. Just tap <strong>Send</strong>. Didn&apos;t open? <a href={waLink(message())} target="_blank" rel="noopener noreferrer" className="underline">Click here</a>.
            </p>
          )}

          <button type="submit" disabled={status === "sending"} className="btn mt-6 w-full bg-green-600 text-base text-white hover:bg-green-700">
            <WhatsAppIcon /> {status === "sending" ? "Sending…" : "Send Enquiry on WhatsApp"}
          </button>
          <p className="mt-3 text-center text-xs text-slate-500">We only use your details to contact you about admission.</p>
        </form>
      </div>
    </section>
  );
}
