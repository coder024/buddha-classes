const STATS = [
  { value: "50+", label: "Active Students", icon: "🎓" },
  { value: "5+", label: "Years Experience", icon: "🏅" },
  { value: "2", label: "Batches: Morning & Evening", icon: "🕒" },
  { value: "1-on-1", label: "Personal Mentorship", icon: "🤝" },
];

export default function StatsBar() {
  return (
    <section aria-label="Key facts" className="bg-saffron-gradient">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 sm:px-6 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="flex items-center gap-3 py-7 text-white sm:justify-center">
            <span className="text-3xl" aria-hidden>
              {s.icon}
            </span>
            <div>
              <p className="font-display text-3xl leading-none font-extrabold">{s.value}</p>
              <p className="mt-1 text-xs font-medium text-orange-50 sm:text-sm">{s.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
