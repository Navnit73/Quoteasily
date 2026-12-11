export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 font-medium ${className}`}>
      <img src="/assets/logo.webp" alt="" width={28} height={28} />
      QuoteEasily
    </span>
  );
}
