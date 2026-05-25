type Fact = { label: string; value: string };

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  facts?: Fact[];
  variant?: "default" | "dark";
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  facts,
  variant = "default",
}: Props) {
  const isDark = variant === "dark";
  return (
    <section
      className={`relative isolate overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-20 ${
        isDark ? "bg-ink-900 text-cream-50" : "bg-cream-50 dark:bg-ink-900 text-ink-900 dark:text-cream-50"
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute -top-24 -right-32 h-[420px] w-[420px] rounded-full blur-3xl animate-blob ${
          isDark ? "bg-brand-500/30" : "bg-brand-200/70"
        }`}
      />
      <div
        aria-hidden="true"
        className={`absolute top-32 -left-32 h-[320px] w-[320px] rounded-full blur-3xl animate-blob [animation-delay:-7s] ${
          isDark ? "bg-accent-500/20" : "bg-accent-300/40"
        }`}
      />
      <div className="grain" />

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <div>
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${
                isDark
                  ? "border-cream-50/15 bg-cream-50/5 text-accent-400"
                  : "border-brand-700/15 dark:border-brand-300/25 bg-cream-100/70 dark:bg-ink-800/70 text-brand-800 dark:text-brand-200"
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className={`absolute inset-0 animate-ping rounded-full opacity-75 ${
                    isDark ? "bg-accent-400" : "bg-brand-500"
                  }`}
                />
                <span
                  className={`relative h-2 w-2 rounded-full ${
                    isDark ? "bg-accent-400" : "bg-brand-600"
                  }`}
                />
              </span>
              {eyebrow}
            </span>

            <h1
              className={`mt-6 font-display text-3xl font-semibold leading-[1.04] tracking-tight sm:text-4xl lg:text-5xl ${
                isDark ? "text-cream-50" : "text-ink-900 dark:text-cream-50"
              }`}
            >
              {title}
            </h1>

            {subtitle && (
              <p
                className={`mt-6 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8 ${
                  isDark ? "text-cream-50/80" : "text-ink-700 dark:text-cream-50/70"
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>

          {facts && facts.length > 0 && (
            <ul
              className={`grid grid-cols-3 gap-3 self-stretch rounded-3xl border p-2 backdrop-blur lg:grid-cols-1 lg:gap-0 lg:divide-y ${
                isDark
                  ? "border-cream-50/10 bg-cream-50/5 lg:divide-cream-50/10"
                  : "border-ink-900/10 dark:border-cream-50/10 bg-cream-100/60 dark:bg-ink-800/60 lg:divide-ink-900/10 dark:divide-cream-50/10"
              }`}
            >
              {facts.map((f) => (
                <li
                  key={f.label}
                  className="px-4 py-4 lg:px-5 lg:py-5"
                >
                  <p
                    className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${
                      isDark ? "text-cream-50/55" : "text-ink-700 dark:text-cream-50/70"
                    }`}
                  >
                    {f.label}
                  </p>
                  <p
                    className={`mt-1 font-display text-lg font-semibold leading-tight sm:text-xl ${
                      isDark ? "text-cream-50" : "text-ink-900 dark:text-cream-50"
                    }`}
                  >
                    {f.value}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
