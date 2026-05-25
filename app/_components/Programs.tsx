import Image from "next/image";
import Link from "next/link";

const PROGRAMS = [
  {
    tag: "Education & mentorship",
    title: "Saturday school & exam clubs",
    body: "Weekly tutoring on Saturday mornings, exam-prep groups in the run-up to KCPE and KCSE, and life-skills mentorship. Free to attend.",
    image:
      "https://images.unsplash.com/photo-1536337005238-94b997371b40?auto=format&fit=crop&w=1100&q=80",
    accent: "from-brand-700/90 via-brand-700/40 to-transparent",
  },
  {
    tag: "Mental wellness",
    title: "Peer circles & anti-stigma talks",
    body: "Twice-weekly peer-led circles for teens, anti-stigma sessions in nearby schools, and warm referrals to partner counsellors. No paperwork, no judgement.",
    image: "https://images.unsplash.com/photo-1582307811683-75b18a39ab71?auto=format&fit=crop&w=1100&q=80",
    accent: "from-brand-800/90 via-brand-800/40 to-transparent",
  },
  {
    tag: "Volunteering & civic action",
    title: "Saturdays on the ground",
    body: "Tutoring shifts, paint-a-classroom days, neighbourhood clean-ups, and one-off community drives. Two hours a month is honestly enough.",
    image: "https://images.unsplash.com/photo-1548102249-acdce64fffbd?auto=format&fit=crop&w=1100&q=80",
    accent: "from-accent-600/90 via-accent-600/40 to-transparent",
  },
  {
    tag: "Environment & conservation",
    title: "Trees, water & the air we breathe",
    body: "Tree-planting weekends, school garden plots, neighbourhood clean-ups, and conservation talks. Every Nairobi neighbourhood deserves green space.",
    image: "https://images.unsplash.com/photo-1459183885421-5cc683b8dbba?auto=format&fit=crop&w=1100&q=80",
    accent: "from-brand-600/90 via-brand-600/40 to-transparent",
  },
  {
    tag: "Equity & GBV prevention",
    title: "Safer spaces, for everyone",
    body: "Awareness workshops on gender-based violence, separate-and-together circles for boys and girls, and warm referrals to partner support services.",
    image: "https://images.unsplash.com/photo-1617056239820-8ce90ba48193?auto=format&fit=crop&w=1100&q=80",
    accent: "from-rose-700/90 via-rose-700/40 to-transparent",
  },
  {
    tag: "Disability inclusion",
    title: "Open doors, by default",
    body: "Accessible meeting spaces, sign-language-friendly events, partnerships with families of children with disabilities, and advocacy in local schools.",
    image: "https://images.unsplash.com/photo-1632932693914-89b90ae3d16d?auto=format&fit=crop&w=1100&q=80",
    accent: "from-brand-800/90 via-brand-800/40 to-transparent",
  },
];

export function Programs() {
  return (
    <section
      id="programs"
      className="relative scroll-mt-24 bg-ink-900 py-24 text-cream-50 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(60%_50%_at_50%_0%,rgba(31,157,85,0.35),transparent)]"
      />
      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-400">
              What we do
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
              Six programme pillars.{" "}
              <span className="text-brand-300">
                Built around the kids next door,
              </span>{" "}
              and growing.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-cream-50/80">
            We&apos;re a small PBO with a broad mandate. Some pillars run weekly
            already; others are forming. Every shilling lives in a public ledger
            our community can read.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p) => (
            <li
              key={p.tag}
              className="hover-lift group relative overflow-hidden rounded-3xl bg-ink-800"
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${p.accent}`}
                />
                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-cream-50/95 dark:bg-ink-900/90 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-800 dark:text-brand-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
                  {p.tag}
                </span>
                <span className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 backdrop-blur transition-colors group-hover:bg-cream-50 dark:group-hover:bg-ink-900 group-hover:text-brand-800 dark:group-hover:text-brand-200">
                  <svg
                    viewBox="0 0 16 16"
                    className="h-4 w-4 transition-transform group-hover:rotate-45"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 11L11 5m0 0H6m5 0v5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                </span>
              </div>
              <div className="p-7">
                <h3 className="font-display text-xl font-semibold leading-snug">
                  {p.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-cream-50/75">
                  {p.body}
                </p>
                <Link
                  href="/programs"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 hover:text-brand-200"
                >
                  How it works
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
              <span className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-500/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
