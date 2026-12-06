import Logo from "./Logo";
import { SITE, BATCHES, telLink, waLink } from "@/lib/site";
import { PinIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export function Location() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.address.mapQuery)}&z=15&output=embed`;
  return (
    <section id="contact" className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <span className="section-eyebrow">Visit Us</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">Our campus in Harnaut</h2>
          <div className="mt-6 space-y-5">
            <p className="flex gap-3">
              <PinIcon className="mt-0.5 h-6 w-6 shrink-0 text-saffron" />
              <span>
                <strong className="block">{SITE.shortName}</strong>
                {SITE.address.line1}
                <br />
                {SITE.address.line2}
              </span>
            </p>
            <p className="flex gap-3">
              <PhoneIcon className="mt-0.5 h-6 w-6 shrink-0 text-saffron" />
              <a href={telLink} className="font-semibold hover:text-saffron">{SITE.phoneDisplay}</a>
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.address.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Get Directions
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <WhatsAppIcon /> WhatsApp
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-orange-100 lg:col-span-3">
          <iframe
            title="Map showing Buddha Classes, Harnaut"
            src={mapSrc}
            className="h-80 w-full lg:h-full lg:min-h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed">
            Entrance coaching for Sainik School, Simultala, Navodaya &amp; RMS, with strong foundations from Class 1 to 8.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["#batches", "Programs & Batches"],
              ["#exams", "Exam Guide"],
              ["#mentors", "Our Mentors"],
              ["#quiz", "Brain-Teaser Quiz"],
              ["#gallery", "Gallery"],
              ["#admission", "Admission Enquiry"],
            ].map(([h, l]) => (
              <li key={h}><a href={h} className="hover:text-orange-300">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white">Batch Timings</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {Object.values(BATCHES).map((b) => (
              <li key={b.label}>
                <span className="font-semibold text-orange-300">{b.icon} {b.label}</span>
                {b.rows.map((r) => (
                  <span key={r.time} className="block text-slate-400">{r.time} · {r.group.split(" · ")[0]}</span>
                ))}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white">Contact</h3>
          <address className="mt-4 text-sm leading-relaxed not-italic">
            {SITE.address.line1}
            <br />
            {SITE.address.line2}
          </address>
          <a href={telLink} className="mt-3 block font-semibold text-white hover:text-orange-300">{SITE.phoneDisplay}</a>
          <a href={`https://${SITE.domain}`} className="text-sm text-orange-300">{SITE.domain}</a>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
        © {year} BUDDHA CLASSES, Harnaut. All rights reserved.
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Buddha Classes on WhatsApp"
      className="fixed right-5 bottom-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-green-500 text-white shadow-xl transition hover:scale-110"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
