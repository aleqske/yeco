import Link from "next/link";

const EVENTS = [
  {
    date: { day: "07", month: "Jun" },
    title: "Saturday school session",
    where: "YECO room, Nairobi",
    time: "9:00 – 12:30",
    tag: "Volunteer",
    spots: "4 tutors needed",
  },
  {
    date: { day: "11", month: "Jun" },
    title: "Wednesday mental-health circle (teens)",
    where: "YECO room, Nairobi",
    time: "16:00 – 17:30",
    tag: "Circle",
    spots: "Drop in welcome",
  },
  {
    date: { day: "14", month: "Jun" },
    title: "Paint-a-classroom day",
    where: "Partner primary school, Nairobi",
    time: "All morning",
    tag: "Build",
    spots: "12 volunteer spots",
  },
  {
    date: { day: "28", month: "Jun" },
    title: "First-ever YECO open day",
    where: "YECO room, Nairobi",
    time: "Afternoon · 14:00",
    tag: "Community",
    spots: "All welcome",
  },
];

const TAG_STYLES: Record<string, string> = {
  Volunteer: "bg-brand-100 dark:bg-brand-900/50 text-brand-800 dark:text-brand-200",
  Circle: "bg-rose-100 text-rose-700",
  Build: "bg-accent-300/40 text-accent-600",
  Community: "bg-ink-900 text-cream-50",
};

export function Events() {
  return (
    <section id="events" className="scroll-mt-24 bg-cream-50 dark:bg-ink-900 py-24 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-700 dark:text-brand-300">
              On the calendar
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink-900 dark:text-cream-50 sm:text-3xl">
              Come spend a Saturday with us.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-ink-700 dark:text-cream-50/70">
              Most of what we do happens in the open, in one rented room,
              with tea in chipped mugs. Show up, lend a hand, or just come
              listen.
            </p>
          </div>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-cream-50 transition-colors hover:bg-brand-800"
          >
            See the full calendar <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ul className="mt-12 divide-y divide-ink-900/10 dark:divide-cream-50/10 overflow-hidden rounded-3xl border border-ink-900/10 dark:border-cream-50/10 bg-cream-100/40 dark:bg-ink-800/40">
          {EVENTS.map((e) => (
            <li
              key={e.title}
              className="group flex flex-col gap-4 p-6 transition-colors hover:bg-cream-100 dark:hover:bg-ink-800 sm:flex-row sm:items-center sm:gap-8 sm:p-7"
            >
              <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-brand-800 text-cream-50">
                <span className="font-display text-xl font-semibold leading-none">
                  {e.date.day}
                </span>
                <span className="mt-1 text-xs uppercase tracking-widest opacity-80">
                  {e.date.month}
                </span>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-semibold uppercase tracking-widest ${
                      TAG_STYLES[e.tag] ?? "bg-brand-100 dark:bg-brand-900/50 text-brand-800 dark:text-brand-200"
                    }`}
                  >
                    {e.tag}
                  </span>
                  <span className="text-xs font-medium text-ink-700 dark:text-cream-50/70">
                    {e.time}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink-900 dark:text-cream-50 sm:text-xl">
                  {e.title}
                </h3>
                <p className="mt-1 text-sm text-ink-700 dark:text-cream-50/70">{e.where}</p>
              </div>
              <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-2">
                <span className="text-xs font-medium uppercase tracking-widest text-ink-700 dark:text-cream-50/70">
                  {e.spots}
                </span>
                <Link
                  href="/volunteer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-900/15 dark:border-cream-50/15 bg-cream-50 dark:bg-ink-900 px-4 py-2 text-sm font-semibold text-ink-900 dark:text-cream-50 transition-all group-hover:border-brand-700 group-hover:bg-brand-700 group-hover:text-cream-50"
                >
                  Join in <span aria-hidden="true">→</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
