import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-cream-50 dark:bg-ink-900 pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-40 h-[520px] w-[520px] rounded-full bg-brand-200/70 blur-3xl animate-blob"
      />
      <div
        aria-hidden="true"
        className="absolute top-40 -left-40 h-[440px] w-[440px] rounded-full bg-accent-300/40 blur-3xl animate-blob [animation-delay:-7s]"
      />
      <div className="grain" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:px-10">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-700/15 dark:border-brand-300/25 bg-cream-100/70 dark:bg-ink-800/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-800 dark:text-brand-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand-500 opacity-75" />
              <span className="relative h-2 w-2 rounded-full bg-brand-600" />
            </span>
            Nairobi-based · NGO, 2026
          </span>

          <p className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.32em] text-accent-600 dark:text-accent-400 sm:text-sm">
            Educate <span className="text-ink-900/30 dark:text-cream-50/30">·</span> Empower <span className="text-ink-900/30 dark:text-cream-50/30">·</span> Elevate
          </p>

          <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.02] tracking-tight text-ink-900 dark:text-cream-50 sm:text-4xl lg:text-5xl">
            For the young people of{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-brand-800 dark:text-brand-200">
                Nairobi
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 240 14"
                className="absolute -bottom-2 left-0 w-full text-accent-400"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9 C 60 2, 180 2, 238 8"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>{" "}
            . Books, friends, and a place to be heard.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-ink-700 dark:text-cream-50/70 sm:text-lg">
            Youth Empowerment in Community Organisation. A Nairobi-based
            Public Benefit Organisation. We run after-school tutoring,
            peer-led mental-health circles, volunteer Saturdays, and
            conservation drives. We&apos;re still small, and we like it that
            way.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/donate"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 px-7 py-4 text-base font-semibold text-cream-50 shadow-[0_18px_40px_-15px_rgba(15,107,52,0.6)] transition-all hover:bg-brand-800 hover:shadow-[0_22px_50px_-12px_rgba(15,107,52,0.7)]"
            >
              Support a kid
              <svg
                viewBox="0 0 16 16"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path
                  d="M4 8h8m0 0l-3-3m3 3l-3 3"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </Link>
            <Link
              href="/volunteer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-900/15 dark:border-cream-50/15 bg-cream-50 dark:bg-ink-900 px-7 py-4 text-base font-semibold text-ink-900 dark:text-cream-50 transition-colors hover:border-ink-900/30 dark:hover:border-cream-50/30 hover:bg-cream-100 dark:hover:bg-ink-800"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M8 14s-5-3.5-5-7.5A3.5 3.5 0 0 1 8 4a3.5 3.5 0 0 1 5 2.5C13 10.5 8 14 8 14z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinejoin="round"
                />
              </svg>
              Spend a Saturday with us
            </Link>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-ink-900/10 dark:border-cream-50/10 pt-8">
            {[
              { value: "80+", label: "Young people we work with" },
              { value: "18", label: "Active volunteers" },
              { value: "6", label: "Programme pillars" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-xl font-semibold text-brand-800 dark:text-brand-200 sm:text-2xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-sm text-ink-700 dark:text-cream-50/70">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative reveal [animation-delay:120ms]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-brand-900 shadow-[0_40px_80px_-30px_rgba(7,48,24,0.5)]">
            <Image
              src="https://images.unsplash.com/photo-1547496613-4e19af6736dc?auto=format&fit=crop&w=1200&q=80"
              alt="A smiling young boy among friends"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/70 via-brand-900/10 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-cream-50/95 dark:bg-ink-900/90 p-5 backdrop-blur">
              <p className="font-display text-lg leading-snug text-ink-900 dark:text-cream-50">
                “The Saturday club is the only place I can talk about what
                happens at home. Nobody laughs at me here.”
              </p>
              <p className="mt-2 text-sm font-medium text-ink-700 dark:text-cream-50/70">
                Faith, 15 · Saturday club regular
              </p>
            </div>
          </div>

          <div className="absolute -left-6 top-10 hidden rotate-[-4deg] rounded-2xl bg-accent-400 px-5 py-3 shadow-lg sm:block">
            <p className="font-display text-sm font-semibold text-ink-900 dark:text-cream-50">
              ★ Registered NGO · Kenya 2026
            </p>
          </div>
          <div className="absolute -right-4 -bottom-4 hidden rounded-2xl bg-brand-700 px-5 py-3 text-cream-50 shadow-lg sm:block">
            <p className="text-xs uppercase tracking-widest opacity-80">
              Weekly circles
            </p>
            <p className="font-display text-xl font-semibold">3 / wk</p>
          </div>
        </div>
      </div>
    </section>
  );
}
