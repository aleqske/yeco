const QUOTES = [
  {
    quote:
      "I came to YECO for the tutoring. I stayed because Joy's circle is the only place I can say I'm not okay without it being a whole thing.",
    name: "Brenda M.",
    role: "Saturday club regular, 15 · Nairobi",
  },
  {
    quote:
      "These kids don't need a glossy NGO. They need someone to show up every Saturday. YECO does. That's why our clinic refers families to them.",
    name: "Daniel Mwangi",
    role: "Clinical officer, partner clinic, Nairobi",
  },
  {
    quote:
      "I've volunteered for two terms and I've never been asked to do anything that wasn't useful. The ledger is on the wall. You can read it.",
    name: "Faith Njeri",
    role: "Volunteer, UoN student",
  },
];

export function Testimonials() {
  return (
    <section className="bg-cream-100 dark:bg-ink-800 py-24 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-700 dark:text-brand-300">
            In their words
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink-900 dark:text-cream-50 sm:text-3xl">
            From the people we work with, and for.
          </h2>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {QUOTES.map((q, i) => (
            <li
              key={q.name}
              className={`hover-lift relative rounded-3xl p-8 ${
                i === 1
                  ? "bg-ink-900 text-cream-50"
                  : "bg-cream-50 dark:bg-ink-900 text-ink-900 dark:text-cream-50"
              }`}
            >
              <svg
                viewBox="0 0 32 32"
                aria-hidden="true"
                className={`mb-5 h-9 w-9 ${
                  i === 1 ? "text-accent-400" : "text-brand-500"
                }`}
              >
                <path
                  d="M11 8c-4 1-7 5-7 11v5h8v-9H7c0-3 1.5-5 4-6V8zm14 0c-4 1-7 5-7 11v5h8v-9h-5c0-3 1.5-5 4-6V8z"
                  fill="currentColor"
                />
              </svg>
              <p
                className={`font-display text-base leading-relaxed sm:text-lg sm:leading-snug ${
                  i === 1 ? "text-cream-50" : "text-ink-900 dark:text-cream-50"
                }`}
              >
                {q.quote}
              </p>
              <div className="mt-8 flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-display text-base font-semibold ${
                    i === 1
                      ? "bg-cream-50/15 text-cream-50"
                      : "bg-brand-100 dark:bg-brand-900/50 text-brand-800 dark:text-brand-200"
                  }`}
                >
                  {q.name[0]}
                </span>
                <div>
                  <p
                    className={`text-sm font-semibold ${
                      i === 1 ? "text-cream-50" : "text-ink-900 dark:text-cream-50"
                    }`}
                  >
                    {q.name}
                  </p>
                  <p
                    className={`text-xs ${
                      i === 1 ? "text-cream-50/70" : "text-ink-700 dark:text-cream-50/70"
                    }`}
                  >
                    {q.role}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
