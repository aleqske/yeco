export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 40 40" aria-hidden="true" className="h-9 w-9 shrink-0">
        <defs>
          <linearGradient id="yeco-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1f9d55" />
            <stop offset="100%" stopColor="#0f6b34" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="20" fill="url(#yeco-mark)" />
        <path
          d="M12 22c4 0 6-4 8-4s4 4 8 4"
          stroke="#fbf8f1"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="20" cy="14" r="3" fill="#fbbf24" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-display text-xl font-semibold tracking-tight text-brand-900 dark:text-cream-50">
          YECO
        </span>
        <span className="text-[10px] uppercase tracking-[0.18em] text-ink-700 dark:text-cream-50/70">
          Foundation
        </span>
      </div>
    </div>
  );
}
