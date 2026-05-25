type Belief = {
  text: string;
  icon: React.ReactNode;
};

const TOP_ROW: Belief[] = [
  {
    text: "Listen before fixing",
    icon: (
      <path
        d="M4 14v-2a8 8 0 1 1 16 0v2m-2 0h-2v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2zm-12 0h2v6H6a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinejoin="round"
      />
    ),
  },
  {
    text: "Mental health is health",
    icon: (
      <path
        d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinejoin="round"
      />
    ),
  },
  {
    text: "Education is a door, not a destination",
    icon: (
      <path
        d="M4 6h16v12H4z M4 6l8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinejoin="round"
      />
    ),
  },
  {
    text: "Joy is a right",
    icon: (
      <path
        d="M12 3v3m0 12v3m9-9h-3M6 12H3m13.5-6.5l-2 2m-7 7l-2 2m11 0l-2-2m-7-7l-2-2M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
    ),
  },
  {
    text: "Show up consistently",
    icon: (
      <path
        d="M4 7h16M4 12h10M4 17h16"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
    ),
  },
];

const BOTTOM_ROW: Belief[] = [
  {
    text: "Neighbours know best",
    icon: (
      <path
        d="M3 21V10l9-7 9 7v11h-6v-7H9v7H3z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinejoin="round"
      />
    ),
  },
  {
    text: "Small and steady wins",
    icon: (
      <path
        d="M5 19l5-5 4 4 5-7m0 0v5m0-5h-5"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    text: "Doors open by default",
    icon: (
      <path
        d="M5 21V5a2 2 0 0 1 2-2h7l5 5v13H5z M15 4v4h4"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinejoin="round"
      />
    ),
  },
  {
    text: "Every shilling, on the wall",
    icon: (
      <path
        d="M12 3v18M7 7h7a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h8"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
    ),
  },
  {
    text: "No one grows up alone",
    icon: (
      <path
        d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm6 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1M14 14h2a5 5 0 0 1 5 5v1"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinejoin="round"
      />
    ),
  },
];

const ROTATIONS = [-4, 3, -2, 4, -3, 2, -5, 3, -2, 4];

type Variant = "cream" | "brand" | "ink" | "accent";

const VARIANTS: Variant[] = ["cream", "cream", "brand", "cream", "ink", "cream", "accent", "cream", "cream", "brand"];

const VARIANT_STYLES: Record<Variant, { card: string; icon: string; pin: string }> = {
  cream: {
    card: "bg-cream-50 dark:bg-ink-900 border border-ink-900/10 dark:border-cream-50/10 text-ink-800 dark:text-cream-50/90",
    icon: "text-brand-700 dark:text-brand-300",
    pin: "bg-ink-900",
  },
  brand: {
    card: "bg-brand-700 text-cream-50 border border-brand-800",
    icon: "text-accent-400",
    pin: "bg-brand-900",
  },
  ink: {
    card: "bg-ink-900 text-cream-50 border border-ink-900",
    icon: "text-accent-400",
    pin: "bg-ink-900",
  },
  accent: {
    card: "bg-accent-400 text-ink-900 dark:text-cream-50 border border-accent-500",
    icon: "text-ink-900 dark:text-cream-50",
    pin: "bg-accent-600",
  },
};

function HangingCard({
  belief,
  rotate,
  variant,
}: {
  belief: Belief;
  rotate: number;
  variant: Variant;
}) {
  const styles = VARIANT_STYLES[variant];
  return (
    <div className="relative pt-8">
      <span
        aria-hidden="true"
        className={`absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.25)] ${styles.pin}`}
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-3 h-5 w-px -translate-x-1/2 bg-ink-900/45"
      />

      <div
        className={`flex origin-top items-center gap-2.5 rounded-2xl px-4 py-3 shadow-[0_14px_28px_-14px_rgba(11,26,19,0.45)] ${styles.card}`}
        style={{ transform: `rotate(${rotate}deg)` }}
      >
        <svg
          viewBox="0 0 24 24"
          className={`h-4 w-4 shrink-0 ${styles.icon}`}
          aria-hidden="true"
        >
          {belief.icon}
        </svg>
        <span className="text-sm font-medium tracking-tight whitespace-nowrap sm:text-base">
          {belief.text}
        </span>
      </div>
    </div>
  );
}

export function Marquee() {
  const top = [...TOP_ROW, ...TOP_ROW];
  const bottom = [...BOTTOM_ROW, ...BOTTOM_ROW];
  return (
    <section
      aria-label="What we believe"
      className="relative overflow-hidden border-y border-ink-900/10 dark:border-cream-50/10 bg-cream-100 dark:bg-ink-800 py-14"
    >
      <div className="mb-10 flex flex-col items-center gap-2 px-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-700/15 dark:border-brand-300/25 bg-cream-50 dark:bg-ink-900 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-800 dark:text-brand-200">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
          What we believe
        </span>
        <p className="font-display text-base font-medium leading-snug text-ink-900 dark:text-cream-50 sm:text-lg">
          Ten short sentences we&apos;d like every kid in Nairobi to grow
          up hearing.
        </p>
      </div>

      <div className="mx-auto w-full max-w-7xl space-y-10 px-6 lg:px-10">
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
          <ul className="flex w-max items-start gap-6 whitespace-nowrap animate-marquee will-change-transform">
            {top.map((b, i) => (
              <li key={`top-${i}`}>
                <HangingCard
                  belief={b}
                  rotate={ROTATIONS[i % ROTATIONS.length]}
                  variant={VARIANTS[i % VARIANTS.length]}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
          <ul className="flex w-max items-start gap-6 whitespace-nowrap animate-marquee will-change-transform [animation-direction:reverse] [animation-duration:55s]">
            {bottom.map((b, i) => (
              <li key={`bot-${i}`}>
                <HangingCard
                  belief={b}
                  rotate={ROTATIONS[(i + 3) % ROTATIONS.length]}
                  variant={VARIANTS[(i + 4) % VARIANTS.length]}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
