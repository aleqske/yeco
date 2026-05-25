import Link from "next/link";

type Page = { href: string; label: string; eyebrow: string };

const ALL: Page[] = [
  { href: "/about", label: "Our story", eyebrow: "About" },
  { href: "/programs", label: "Six programme pillars", eyebrow: "Programs" },
  { href: "/impact", label: "Small numbers, real people", eyebrow: "Impact" },
  { href: "/stories", label: "Stories from the field", eyebrow: "Stories" },
  { href: "/events", label: "On the calendar", eyebrow: "Events" },
  { href: "/volunteer", label: "Spend a Saturday with us", eyebrow: "Volunteer" },
  { href: "/donate", label: "Keep the doors open", eyebrow: "Donate" },
];

export function RelatedPages({ current }: { current: string }) {
  const items = ALL.filter((p) => p.href !== current).slice(0, 3);
  return (
    <section className="bg-cream-50 dark:bg-ink-900 py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-700 dark:text-brand-300">
          While you&apos;re here
        </p>
        <h2 className="mt-3 font-display text-xl font-semibold leading-tight text-ink-900 dark:text-cream-50 sm:text-2xl">
          Three more corners of YECO.
        </h2>
        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {items.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className="hover-lift group flex h-full flex-col justify-between rounded-3xl border border-ink-900/10 dark:border-cream-50/10 bg-cream-100/60 dark:bg-ink-800/60 p-7 transition-colors hover:bg-cream-100 dark:hover:bg-ink-800"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-700 dark:text-brand-300">
                    {p.eyebrow}
                  </p>
                  <p className="mt-3 font-display text-xl font-semibold leading-snug text-ink-900 dark:text-cream-50">
                    {p.label}
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 dark:text-brand-200 transition-transform group-hover:translate-x-1">
                  Open <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
