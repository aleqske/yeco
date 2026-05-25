"use client";

import Image from "next/image";
import { useId, useMemo, useState } from "react";

type Story = {
  id: string;
  title: string;
  excerpt: string;
  tag: string;
  when: string;
  image: string;
};

const STORIES: Story[] = [
  {
    id: "first-chalkboard",
    title: "The first chalkboard",
    excerpt:
      "How four neighbours and one borrowed bench became a Saturday school.",
    tag: "Education",
    when: "Late 2023",
    image: "https://images.unsplash.com/photo-1521493959102-bdd6677fdd81?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "joys-wednesday-circle",
    title: "Joy's Wednesday circle",
    excerpt:
      "Why we let teenagers run their own mental-health group, and what we learned in the first month.",
    tag: "Mental wellness",
    when: "Early 2024",
    image: "https://images.unsplash.com/photo-1543689604-6fe8dbcd1f59?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "register-hits-forty",
    title: "The morning the register hit forty",
    excerpt:
      "We planned for twelve. Forty kids walked in. What we figured out by lunchtime.",
    tag: "Education",
    when: "March 2024",
    image: "https://images.unsplash.com/photo-1473649085228-583485e6e4d7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "unplanned-cleanup",
    title: "The clean-up nobody planned",
    excerpt:
      "A Saturday walk back from tutoring turned into a half-day neighbourhood clean-up.",
    tag: "Environment",
    when: "May 2024",
    image: "https://images.unsplash.com/photo-1459183885421-5cc683b8dbba?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "counsellor-who-said-yes",
    title: "A counsellor who said yes",
    excerpt:
      "How one volunteer therapist quietly changed the shape of our referral list.",
    tag: "Mental wellness",
    when: "June 2024",
    image: "https://images.unsplash.com/photo-1582307811683-75b18a39ab71?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "twenty-saplings",
    title: "Twenty saplings on a school field",
    excerpt:
      "Our first tree-planting. What survived, what didn't, and what we'd do differently.",
    tag: "Environment",
    when: "August 2024",
    image: "https://images.unsplash.com/photo-1536337005238-94b997371b40?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "sign-language-saturdays",
    title: "Sign-language Saturdays",
    excerpt:
      "A deaf student asked if she could come. We learned together. So did her brother, then her class.",
    tag: "Inclusion",
    when: "October 2024",
    image: "https://images.unsplash.com/photo-1567057419565-4349c49d8a04?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "boys-circle",
    title: "The boys' circle",
    excerpt:
      "We thought no one would come. Eleven boys showed up. The conversation was about fathers.",
    tag: "Equity",
    when: "January 2025",
    image: "https://images.unsplash.com/photo-1617056239820-8ce90ba48193?auto=format&fit=crop&w=900&q=80",
  },
];

const PER_PAGE = 6;

export function StoriesBrowser() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const inputId = useId();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STORIES;
    return STORIES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.excerpt.toLowerCase().includes(q) ||
        s.tag.toLowerCase().includes(q) ||
        s.when.toLowerCase().includes(q),
    );
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PER_PAGE;
  const visible = filtered.slice(start, start + PER_PAGE);

  return (
    <section
      aria-label="Browse all stories"
      className="bg-cream-50 dark:bg-ink-900 py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-700 dark:text-brand-300">
              The archive
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink-900 dark:text-cream-50 sm:text-3xl">
              Browse every story.
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-700 dark:text-cream-50/70">
              Search by name, topic, or when it happened. We add a new one
              most months.
            </p>
          </div>

          <label
            htmlFor={inputId}
            className="group flex w-full max-w-md items-center gap-3 rounded-full border-2 border-ink-900/10 dark:border-cream-50/10 bg-cream-100/60 dark:bg-ink-800/60 px-5 py-3 transition-colors focus-within:border-brand-700 dark:focus-within:border-brand-300"
          >
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4 shrink-0 text-ink-700 dark:text-cream-50/70"
              aria-hidden="true"
            >
              <path
                d="M9 3a6 6 0 1 1 0 12A6 6 0 0 1 9 3zm0 0v0m4.2 10.2l4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <input
              id={inputId}
              type="search"
              placeholder="Search stories, topics, dates..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              className="w-full bg-transparent text-sm text-ink-900 dark:text-cream-50 outline-none placeholder:text-ink-700/50 dark:placeholder:text-cream-50/40"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setPage(1);
                }}
                className="text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-300 hover:text-brand-800 dark:hover:text-brand-200"
              >
                Clear
              </button>
            )}
          </label>
        </div>

        <p
          className="mt-8 text-xs font-medium uppercase tracking-widest text-ink-700 dark:text-cream-50/70"
          aria-live="polite"
        >
          {filtered.length === 0
            ? "No stories match that search."
            : filtered.length === 1
              ? "1 story"
              : `${filtered.length} stories`}
          {filtered.length > PER_PAGE
            ? ` · page ${safePage} of ${totalPages}`
            : ""}
        </p>

        {visible.length > 0 ? (
          <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((s) => (
              <li
                key={s.id}
                className="hover-lift group overflow-hidden rounded-2xl bg-cream-100/60 dark:bg-ink-800/60"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-cream-50/95 dark:bg-ink-900/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-brand-800 dark:text-brand-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
                    {s.tag}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-700 dark:text-cream-50/60">
                    {s.when}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink-900 dark:text-cream-50">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink-700 dark:text-cream-50/70">
                    {s.excerpt}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-ink-900/15 dark:border-cream-50/15 bg-cream-100/40 dark:bg-ink-800/40 p-10 text-center">
            <p className="font-display text-lg text-ink-900 dark:text-cream-50">
              Nothing here yet.
            </p>
            <p className="mt-2 text-sm text-ink-700 dark:text-cream-50/70">
              Try a different word: a topic, a name, a date.
            </p>
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="Stories pagination"
            className="mt-10 flex items-center justify-between gap-4"
          >
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="inline-flex items-center gap-2 rounded-full border border-ink-900/15 dark:border-cream-50/15 bg-cream-50 dark:bg-ink-900 px-5 py-2.5 text-sm font-semibold text-ink-900 dark:text-cream-50 transition-colors enabled:hover:bg-cream-100 enabled:dark:hover:bg-ink-800 disabled:opacity-40"
            >
              <span aria-hidden="true">←</span> Previous
            </button>

            <ol className="hidden items-center gap-2 sm:flex">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <li key={n}>
                  <button
                    type="button"
                    onClick={() => setPage(n)}
                    aria-current={n === safePage ? "page" : undefined}
                    className={`h-10 w-10 rounded-full text-sm font-semibold transition-colors ${
                      n === safePage
                        ? "bg-brand-700 text-cream-50"
                        : "border border-ink-900/15 dark:border-cream-50/15 bg-cream-50 dark:bg-ink-900 text-ink-900 dark:text-cream-50 hover:bg-cream-100 dark:hover:bg-ink-800"
                    }`}
                  >
                    {n}
                  </button>
                </li>
              ))}
            </ol>

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="inline-flex items-center gap-2 rounded-full border border-ink-900/15 dark:border-cream-50/15 bg-cream-50 dark:bg-ink-900 px-5 py-2.5 text-sm font-semibold text-ink-900 dark:text-cream-50 transition-colors enabled:hover:bg-cream-100 enabled:dark:hover:bg-ink-800 disabled:opacity-40"
            >
              Next <span aria-hidden="true">→</span>
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
