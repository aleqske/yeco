"use client";

import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full flex-col gap-3 sm:flex-row"
    >
      <label className="sr-only" htmlFor="newsletter-email">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@email.com"
        className="flex-1 rounded-full border border-cream-50/15 bg-cream-50/5 px-5 py-3 text-sm text-cream-50 placeholder:text-cream-50/40 outline-none transition-colors focus:border-accent-400 focus:bg-cream-50/10"
        disabled={submitted}
      />
      <button
        type="submit"
        className="rounded-full bg-accent-400 px-6 py-3 text-sm font-semibold text-ink-900 dark:text-cream-50 transition-colors hover:bg-accent-300 disabled:opacity-70"
        disabled={submitted}
      >
        {submitted ? "Thanks, see you soon!" : "Sign me up"}
      </button>
    </form>
  );
}
