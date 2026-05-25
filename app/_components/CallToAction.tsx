"use client";

import { useState } from "react";

const AMOUNTS = [10, 25, 50, 100];

export function CallToAction() {
  const [amount, setAmount] = useState<number>(25);
  const [custom, setCustom] = useState<string>("");
  const [frequency, setFrequency] = useState<"once" | "monthly">("monthly");

  const active = custom ? Number(custom) || 0 : amount;

  return (
    <section
      id="donate"
      className="relative isolate scroll-mt-24 overflow-hidden bg-brand-900 py-24 text-cream-50 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-40 h-[480px] w-[480px] rounded-full bg-brand-500/30 blur-3xl animate-blob"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-32 h-[460px] w-[460px] rounded-full bg-accent-500/20 blur-3xl animate-blob [animation-delay:-6s]"
      />
      <div className="grain opacity-[0.08]" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:px-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-400">
            Help us keep the doors open
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
            $10 buys supplies for a Saturday session.{" "}
            <span className="text-brand-300">$25 keeps a circle running for a week.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-cream-50/80">
            We&apos;re a small, neighbour-led non-profit. Every shilling is
            tracked in a ledger our community can read. We&apos;d rather have
            10 people give monthly than one big cheque we can&apos;t plan
            around.
          </p>

          <div
            id="volunteer"
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="mailto:hello@yeco.or.ke"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-50/25 bg-cream-50/5 px-7 py-4 text-base font-semibold text-cream-50 backdrop-blur transition-colors hover:bg-cream-50/10"
            >
              Volunteer with us
            </a>
            <a
              href="mailto:hello@yeco.or.ke"
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-semibold text-cream-50 underline-offset-4 hover:underline"
            >
              Say hi by email <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="rounded-3xl bg-cream-50 dark:bg-ink-900 p-7 text-ink-900 dark:text-cream-50 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:p-9">
          <div className="flex items-center justify-between">
            <p className="font-display text-xl font-semibold">Make a gift</p>
            <span className="rounded-full bg-brand-100 dark:bg-brand-900/50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-800 dark:text-brand-200">
              Receipt provided
            </span>
          </div>

          <div className="mt-6 inline-flex rounded-full border border-ink-900/10 dark:border-cream-50/10 bg-cream-100 dark:bg-ink-800 p-1">
            {(["monthly", "once"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFrequency(f)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  frequency === f
                    ? "bg-brand-700 text-cream-50"
                    : "text-ink-700 dark:text-cream-50/70 hover:text-ink-900 dark:hover:text-cream-50"
                }`}
              >
                {f === "monthly" ? "Monthly" : "One-time"}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-4 gap-2">
            {AMOUNTS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => {
                  setAmount(a);
                  setCustom("");
                }}
                className={`rounded-2xl border-2 py-3 font-display text-lg font-semibold transition-colors ${
                  active === a && !custom
                    ? "border-brand-700 bg-brand-50 dark:bg-brand-900/30 text-brand-800 dark:text-brand-200"
                    : "border-ink-900/10 dark:border-cream-50/10 bg-cream-50 dark:bg-ink-900 text-ink-900 dark:text-cream-50 hover:border-brand-700/40"
                }`}
              >
                ${a}
              </button>
            ))}
          </div>

          <label className="mt-4 block">
            <span className="text-xs font-semibold uppercase tracking-widest text-ink-700 dark:text-cream-50/70">
              Custom amount
            </span>
            <div className="mt-2 flex items-center rounded-2xl border-2 border-ink-900/10 dark:border-cream-50/10 bg-cream-50 dark:bg-ink-900 px-4 focus-within:border-brand-700">
              <span className="font-display text-lg text-ink-700 dark:text-cream-50/70">$</span>
              <input
                type="number"
                inputMode="decimal"
                min={1}
                placeholder="Other"
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                className="w-full bg-transparent px-2 py-3 font-display text-lg outline-none placeholder:text-ink-700/40"
              />
              <span className="text-sm text-ink-700 dark:text-cream-50/70">USD</span>
            </div>
          </label>

          <button
            type="button"
            className="mt-6 w-full rounded-full bg-brand-700 px-6 py-4 text-base font-semibold text-cream-50 shadow-lg shadow-brand-900/30 transition-colors hover:bg-brand-800"
          >
            Give ${active > 0 ? active : 0}
            {frequency === "monthly" ? " / month" : ""}
          </button>

          <p className="mt-4 flex items-center gap-2 text-xs text-ink-700 dark:text-cream-50/70">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
              <path
                d="M4 7V5a4 4 0 1 1 8 0v2m-9 0h10v7H3V7z"
                stroke="currentColor"
                strokeWidth="1.4"
                fill="none"
                strokeLinejoin="round"
              />
            </svg>
            Pay via card or M-Pesa · We&apos;ll send a receipt
          </p>
        </div>
      </div>
    </section>
  );
}
