import Link from "next/link";

export function HomeCta() {
  return (
    <section className="bg-cream-50 dark:bg-ink-900 py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-brand-900 px-8 py-14 text-cream-50 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-400">
                Two ways to help today
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                Give $10 once.{" "}
                <span className="text-brand-300">
                  Or spend a Saturday with us.
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-cream-50/80">
                We&apos;re neighbour-led, based in Nairobi, and not going
                anywhere. Help us keep the doors open. Your time matters as
                much as money.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/donate"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-400 px-7 py-4 text-base font-semibold text-ink-900 dark:text-cream-50 transition-colors hover:bg-accent-300"
              >
                Make a gift
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/volunteer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-50/25 px-7 py-4 text-base font-semibold text-cream-50 hover:bg-cream-50/5"
              >
                Volunteer with us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
