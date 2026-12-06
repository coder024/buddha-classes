"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { PhoneIcon } from "./Icons";
import { telLink } from "@/lib/site";

const LINKS = [
  { href: "#batches", label: "Batches" },
  { href: "#exams", label: "Exam Guide" },
  { href: "#mentors", label: "Mentors" },
  { href: "#quiz", label: "Brain-Teaser" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "bg-white/95 shadow-md backdrop-blur" : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Main">
        <a href="#top" aria-label="Buddha Classes home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm font-medium text-slate-700 transition hover:text-saffron">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={telLink} className="flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-saffron">
            <PhoneIcon className="h-4 w-4" /> Call
          </a>
          <a href="#admission" className="btn btn-primary !py-2.5 text-sm">
            Free Demo Class
          </a>
        </div>

        <button
          className="rounded-lg p-2 text-navy lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2}>
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-orange-100 bg-white px-4 pb-5 lg:hidden">
          <ul className="flex flex-col py-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 font-medium text-slate-700">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-3">
            <a href={telLink} className="btn btn-outline !py-2.5 text-sm">
              <PhoneIcon className="h-4 w-4" /> Call Now
            </a>
            <a href="#admission" onClick={() => setOpen(false)} className="btn btn-primary !py-2.5 text-sm">
              Free Demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
