import Image from "next/image";
import Link from "next/link";

export function Story() {
  return (
    <section
      id="stories"
      className="relative scroll-mt-24 bg-cream-100 dark:bg-ink-800 py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-700 dark:text-brand-300">
              Stories from the field
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink-900 dark:text-cream-50 sm:text-3xl">
              People, not statistics.
            </h2>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-2 rounded-full border border-ink-900/15 dark:border-cream-50/15 bg-cream-50 dark:bg-ink-900 px-5 py-2.5 text-sm font-semibold text-ink-900 dark:text-cream-50 transition-colors hover:bg-cream-200 dark:hover:bg-ink-700"
          >
            Read all stories <span aria-hidden="true">→</span>
          </Link>
        </div>

        <article className="grid grid-cols-1 gap-10 overflow-hidden rounded-[2rem] bg-cream-50 dark:bg-ink-900 shadow-[0_30px_60px_-30px_rgba(11,26,19,0.25)] lg:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-[4/3] w-full lg:aspect-auto">
            <Image
              src="https://images.unsplash.com/photo-1473649085228-583485e6e4d7?auto=format&fit=crop&w=1200&q=80"
              alt="A girl studying in a Kenyan classroom"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-cream-50/95 dark:bg-ink-900/90 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-800 dark:text-brand-200">
              Featured · 2025
            </span>
          </div>
          <div className="p-8 lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-700 dark:text-brand-300">
              Brenda&apos;s story
            </p>
            <h3 className="mt-3 font-display text-xl font-semibold leading-tight text-ink-900 dark:text-cream-50 sm:text-2xl">
              “I used to skip school when I felt heavy. Now I have a place where
              I can just say it.”
            </h3>
            <p className="mt-5 text-base leading-7 text-ink-700 dark:text-cream-50/70">
              Brenda is fifteen, lives down the road from our rented room,
              and started coming to the Saturday club last year. She failed
              her midterms.
              We didn&apos;t talk about that for a while; we played cards
              and she met our peer-mentor, Joy. She&apos;s back in Form 2
              now and helps run the Wednesday mental-health circle for
              kids her age.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/50 font-display text-lg font-semibold text-brand-800 dark:text-brand-200">
                  B
                </span>
                <div>
                  <p className="font-semibold text-ink-900 dark:text-cream-50">Brenda M.</p>
                  <p className="text-sm text-ink-700 dark:text-cream-50/70">
                    Saturday club regular · Nairobi
                  </p>
                </div>
              </div>
              <Link
                href="#"
                className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-cream-50 transition-colors hover:bg-brand-800 sm:ml-auto"
              >
                Read her story <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
