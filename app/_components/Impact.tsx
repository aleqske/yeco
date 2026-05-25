const STATS = [
  {
    value: "80",
    suffix: "+",
    label: "Young people we work with",
    note: "Mostly ages 9 to 19, on the register in Nairobi",
  },
  {
    value: "6",
    suffix: "",
    label: "Programme pillars active",
    note: "Education, mental wellness, volunteering & more",
  },
  {
    value: "24",
    suffix: "",
    label: "Mental-health sessions",
    note: "Held in our first months",
  },
  {
    value: "18",
    suffix: "",
    label: "Active volunteers",
    note: "Most from the neighbourhood",
  },
];

const HIGHLIGHTS = [
  "Constituted as a Public Benefit Organisation under Kenyan law, 2026",
  "Partnered with one local clinic for free counsellor referrals",
  "First tree-planting Saturday: 60 saplings, 22 young people",
  "Still operating out of one rented room, and proud of it",
];

export function Impact() {
  return (
    <section
      id="impact"
      className="relative scroll-mt-24 overflow-hidden bg-cream-50 dark:bg-ink-900 py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-brand-100 dark:bg-brand-900/50 blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-700 dark:text-brand-300">
            By the numbers
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink-900 dark:text-cream-50 sm:text-3xl">
            Small numbers.{" "}
            <span className="text-brand-700 dark:text-brand-300">Real people.</span>
          </h2>
          <p className="mt-5 text-base leading-7 text-ink-700 dark:text-cream-50/70">
            We&apos;re less than two years old. We&apos;re not trying to inflate
            anything. Here&apos;s what your support and our neighbours have
            actually built, and what we&apos;re slowly working toward.
          </p>
        </div>

        <dl className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="hover-lift group rounded-3xl border border-ink-900/5 dark:border-cream-50/5 bg-cream-100/60 dark:bg-ink-800/60 p-7 backdrop-blur"
            >
              <dt className="font-display text-3xl font-semibold tracking-tight text-brand-800 dark:text-brand-200 sm:text-4xl">
                {stat.value}
                <span className="text-accent-500">{stat.suffix}</span>
              </dt>
              <dd className="mt-3">
                <p className="font-semibold text-ink-900 dark:text-cream-50">{stat.label}</p>
                <p className="mt-1 text-sm text-ink-700 dark:text-cream-50/70">{stat.note}</p>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 rounded-3xl bg-ink-900 p-8 text-cream-50 lg:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-400">
                The smaller wins
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold leading-tight sm:text-xl">
                The things we&apos;re proud of this year
              </h3>
            </div>
            <ul className="grid flex-1 gap-x-10 gap-y-3 text-base sm:grid-cols-2 lg:max-w-2xl">
              {HIGHLIGHTS.map((h) => (
                <li key={h} className="flex items-center gap-3">
                  <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                  <span className="leading-7 text-cream-50/90">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
