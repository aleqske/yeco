import Image from "next/image";

const PILLARS = [
  {
    title: "Listen before fixing",
    body: "We don't arrive with solutions. We come with tea, questions, and time, and let the answers come from the people we work with.",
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
    title: "Mental health is health",
    body: "Growing up in Nairobi can be heavy. Our peer-led circles and partner counsellors make it normal, not shameful, to ask for help.",
    icon: (
      <path
        d="M3 20l3-3m12 3l-3-3M9 12a3 3 0 1 1 6 0v.5a3 3 0 0 1-2.5 2.96V17h-1v-1.54A3 3 0 0 1 9 12.5V12zm-4 8h14"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Small and steady",
    body: "We're not trying to be a big NGO. We'd rather know every kid by name and stay for the long walk than scale into a brochure.",
    icon: (
      <path
        d="M4 18l5-5 4 4 7-9m0 0v5m0-5h-5"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
];

export function Mission() {
  return (
    <section
      id="mission"
      className="relative scroll-mt-24 bg-cream-50 dark:bg-ink-900 py-24 lg:py-32"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-10">
        <div className="relative">
          <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-[2rem]">
            <Image
              src="https://images.unsplash.com/photo-1567057419565-4349c49d8a04?auto=format&fit=crop&w=900&q=80"
              alt="Kenyan schoolchildren in green uniforms in a classroom"
              fill
              sizes="(max-width: 1024px) 80vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden w-56 rounded-2xl bg-brand-800 p-5 text-cream-50 shadow-xl sm:block">
            <p className="font-display text-xl leading-tight">
              “Our communities raised us. We&apos;re just trying to pay it forward.”
            </p>
            <p className="mt-3 text-xs uppercase tracking-widest opacity-70">
              Our founding promise
            </p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-700 dark:text-brand-300">
            Our mission
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink-900 dark:text-cream-50 sm:text-3xl">
            From one chalkboard{" "}
            <span className="text-brand-700 dark:text-brand-300">
              to a small Nairobi non-profit.
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-ink-700 dark:text-cream-50/70">
            YECO started in late 2023 as a small Saturday tutoring group.
            Four of us: two teachers, a counsellor, and a volunteer, tired
            of watching bright kids slip away. So we put out a chalkboard.
            Then a few more kids came. Then their friends. We run out of
            one rented room in Nairobi and we&apos;re still small enough
            to know every kid by name. That&apos;s the point.
          </p>

          <ul className="mt-10 space-y-6">
            {PILLARS.map((p) => (
              <li key={p.title} className="flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
                  <svg viewBox="0 0 24 24" className="h-6 w-6">
                    {p.icon}
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink-900 dark:text-cream-50">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-base leading-7 text-ink-700 dark:text-cream-50/70">
                    {p.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
