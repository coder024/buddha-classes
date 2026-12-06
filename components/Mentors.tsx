/* eslint-disable @next/next/no-img-element */

// 📷 To use real photos: drop JPG/WebP files into /public/images/ and change `photo` below.
const MENTORS = [
  {
    name: "Gaurav Kumar",
    role: "Director & Lead Educator",
    photo: "/images/mentor-gaurav.svg",
    experience: "5+ Years",
    subjects: ["Mathematics", "General Science", "General Knowledge"],
    credentials: ["NIT Graduate", "B.A. Graduate", "ITI Certified", "Alumnus, St. Paul's English School"],
    bio: "Brings an engineer's analytical rigour (NIT, ITI) together with a strong arts background, so tough Maths and Science concepts become simple and intuitive for young learners.",
    lead: true,
  },
  {
    name: "Faculty Member 2",
    role: "Language & Comprehension Specialist",
    photo: "/images/mentor-2.svg",
    experience: "Experienced",
    subjects: ["English", "Hindi", "Comprehension"],
    credentials: [],
    bio: "Builds reading, grammar and writing confidence in both English and Hindi, the key to scoring in language sections of every entrance exam.",
    lead: false,
  },
  {
    name: "Faculty Member 3",
    role: "Mental Ability & Foundation Studies",
    photo: "/images/mentor-3.svg",
    experience: "Experienced",
    subjects: ["Reasoning", "Mental Ability", "Foundation"],
    credentials: [],
    bio: "Trains young minds in patterns, series and logic through puzzles and games, and guides Class 1–4 students in their foundation years.",
    lead: false,
  },
];

export default function Mentors() {
  return (
    <section id="mentors" className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Meet Our Mentors</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">Teachers who know each child</h2>
          <p className="mt-3 text-slate-600">Small batches mean every student gets noticed, guided and encouraged.</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {MENTORS.map((m) => (
            <article key={m.name} className={`card flex flex-col p-7 text-center ${m.lead ? "lg:-translate-y-3 ring-2 ring-saffron" : ""}`}>
              <div className="relative mx-auto">
                <img
                  src={m.photo}
                  alt={`Portrait of ${m.name}, ${m.role}`}
                  width={144}
                  height={144}
                  loading="lazy"
                  className="h-36 w-36 rounded-full border-4 border-white object-cover shadow-lg ring-4 ring-orange-200"
                />
                <span className="absolute -right-2 bottom-1 rounded-full bg-saffron px-3 py-1 text-xs font-bold text-white shadow">{m.experience}</span>
              </div>
              {m.lead && <p className="mt-5 text-xs font-bold tracking-widest text-saffron uppercase">Director</p>}
              <h3 className={`font-display text-2xl font-bold ${m.lead ? "mt-1" : "mt-5"}`}>{m.name}</h3>
              <p className="text-sm font-medium text-slate-500">{m.role}</p>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {m.subjects.map((s) => (
                  <span key={s} className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-800">
                    {s}
                  </span>
                ))}
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{m.bio}</p>

              {m.credentials.length > 0 && (
                <ul className="mt-5 grid grid-cols-2 gap-2 text-left text-xs">
                  {m.credentials.map((c) => (
                    <li key={c} className="rounded-lg bg-navy/5 px-2.5 py-2 font-semibold text-navy">
                      🎓 {c}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
