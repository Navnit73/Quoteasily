export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 font-semibold tracking-tight ${className}`}>
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden>
        <rect width="32" height="32" rx="8" fill="var(--primary)" />
        <g transform="translate(-1.5 1)" fill="none" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16.3 22.39A7.5 7.5 0 1 1 22.39 16.3" stroke="#fff" />
          <path d="M16.5 17.5l3.5 3.5 7.5-8.5" stroke="var(--accent)" />
        </g>
      </svg>
      QuoteEasily
    </span>
  );
}
