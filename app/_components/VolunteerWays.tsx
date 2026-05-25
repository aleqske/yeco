import Link from "next/link";

const WAYS = [
  {
    title: "Saturday tutoring",
    body: "Help kids with primary or secondary schoolwork: English, maths, science. You don't need to be a teacher. Patient and warm is enough.",
    commitment: "3 hrs · weekly preferred",
    icon: (
      <path
        d="M4 6h16v12H4z M4 6l8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Mental-health circle co-host",
    body: "Sit in on our peer-led teen circles as a calm adult presence. Light training first. You'll mostly listen; that's the whole job.",
    commitment: "90 min · Wed or Sat",
    icon: (
      <path
        d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Build & paint days",
    body: "One-off Saturdays: paint a classroom, build a bench, sort donated books. Friends and families welcome.",
    commitment: "Drop-in · monthly",
    icon: (
      <path
        d="M14 4l6 6-9 9H5v-6l9-9zm-3 12l-3-3"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    ),
  },
  {
    title: "Skills you already have",
    body: "Web, design, accounting, photography, social media: we need help we can't pay for. Tell us what you do and we'll find a way to fit it in.",
    commitment: "Remote OK · flexible",
    icon: (
      <path
        d="M3 12l4-4 4 4 4-4 4 4M3 18h18"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
    ),
  },
];

export function VolunteerWays() {
  return (
    <section className="bg-cream-50 dark:bg-ink-900 py-24 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-700 dark:text-brand-300">
            How to help
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink-900 dark:text-cream-50 sm:text-3xl">
            Four ways in.{" "}
            <span className="text-brand-700 dark:text-brand-300">Pick what fits.</span>
          </h2>
          <p className="mt-5 text-base leading-7 text-ink-700 dark:text-cream-50/70">
            We won&apos;t ask for more than you can give. A two-hour Saturday a
            month is genuinely useful, promise.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {WAYS.map((w) => (
            <li
              key={w.title}
              className="hover-lift flex gap-5 rounded-3xl border border-ink-900/10 dark:border-cream-50/10 bg-cream-100/60 dark:bg-ink-800/60 p-7"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
                <svg viewBox="0 0 24 24" className="h-6 w-6">
                  {w.icon}
                </svg>
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-ink-900 dark:text-cream-50">
                  {w.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-ink-700 dark:text-cream-50/70">
                  {w.body}
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-300">
                  {w.commitment}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-14 rounded-3xl bg-ink-900 p-8 text-cream-50 lg:p-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-400">
                Just want to come once?
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold leading-tight sm:text-2xl">
                That&apos;s the best way to start.
              </h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-cream-50/80">
                Almost everyone who volunteers regularly came once first. No
                commitment, just walk over to our Nairobi room on a
                Saturday morning. Tea&apos;s already on, the kids will
                introduce themselves.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:hello@yeco.or.ke?subject=I'd%20like%20to%20visit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-400 px-7 py-4 text-base font-semibold text-ink-900 dark:text-cream-50 transition-colors hover:bg-accent-300"
              >
                Email us to drop by
              </a>
              <Link
                href="/events"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-50/25 px-7 py-4 text-base font-semibold text-cream-50 hover:bg-cream-50/5"
              >
                See what&apos;s on
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
