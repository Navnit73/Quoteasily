// The Quoteasily mark: a "Q" whose tail is an approval check, on a cobalt tile.
// Keep src/app/icon.svg in sync if these paths change.
export const BRAND = { tile: "#2450f0", q: "#ffffff", check: "#ffb224" };

export function Mark({ size = 32, title }: { size?: number; title?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <rect width="32" height="32" rx="8" fill={BRAND.tile} />
      <g transform="translate(-1.5 1)" fill="none" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.3 22.39A7.5 7.5 0 1 1 22.39 16.3" stroke={BRAND.q} />
        <path d="M16.5 17.5l3.5 3.5 7.5-8.5" stroke={BRAND.check} />
      </g>
    </svg>
  );
}
