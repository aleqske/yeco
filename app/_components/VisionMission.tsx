const VALUES = [
  {
    title: "Integrity",
    body: "We say what we do. We do what we say. We make our mistakes in public.",
  },
  {
    title: "Accountability",
    body: "Annual audits. A ledger our community can read. Every decision recorded.",
  },
  {
    title: "Equality",
    body: "Every member, every kid, every voice, regardless of gender, ability, or background.",
  },
  {
    title: "Transparency",
    body: "Open books, open meetings, open agendas. Sunlight is the cheapest disinfectant.",
  },
  {
    title: "Social justice",
    body: "We go where we&apos;re needed in Nairobi, neighbourhood by neighbourhood. We name that, plainly.",
  },
  {
    title: "Human dignity",
    body: "Nobody we work with is a project. Every person leaves our circles a little taller.",
  },
];

export function VisionMission() {
  return (
    <section className="bg-cream-100 dark:bg-ink-800 py-24 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="rounded-3xl bg-cream-50 dark:bg-ink-900 p-8 shadow-[0_30px_60px_-30px_rgba(11,26,19,0.18)] lg:p-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-700/15 dark:border-brand-300/25 bg-brand-50 dark:bg-brand-900/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-800 dark:text-brand-200">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
              Our vision
            </span>
            <p className="mt-5 font-display text-xl leading-snug text-ink-900 dark:text-cream-50 sm:text-2xl">
              A society where every individual, regardless of background or
              ability, thrives in a supportive, educated, and empowered
              community that values environmental conservation, mental wellness,
              equality, and personal growth.
            </p>
          </div>
          <div className="rounded-3xl bg-ink-900 p-8 text-cream-50 shadow-[0_30px_60px_-30px_rgba(7,48,24,0.45)] lg:p-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream-50/15 bg-cream-50/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-400">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
              Our mission
            </span>
            <p className="mt-5 font-display text-xl leading-snug sm:text-2xl">
              To inspire and empower communities through sustainable programmes
              that promote environmental stewardship, lifelong learning, mental
              wellness, youth development, inclusion of persons with
              disabilities, and the prevention of gender-based violence.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-700 dark:text-brand-300">
                Our values
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink-900 dark:text-cream-50 sm:text-3xl">
                Six words.{" "}
                <span className="text-brand-700 dark:text-brand-300">A daily test.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-ink-700 dark:text-cream-50/70">
              Lifted directly from our constitution. We&apos;d rather live them
              than print them on a tote bag.
            </p>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <li
                key={v.title}
                className="hover-lift rounded-2xl border border-ink-900/10 dark:border-cream-50/10 bg-cream-50 dark:bg-ink-900 p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/50 font-display text-sm font-semibold text-brand-800 dark:text-brand-200">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-cream-50">
                    {v.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-ink-700 dark:text-cream-50/70">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
