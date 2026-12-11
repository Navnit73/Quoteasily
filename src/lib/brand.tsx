// The Quoteasily mark (document with quote marks and a lightning badge). One source image for every size:
// src/app/icon.png, apple-icon.png, favicon.ico, public/logo.png and public/brand/mark.png. apps/app uses the same files.
export function Mark({ size = 32, title }: { size?: number; title?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/mark.png" width={size} height={size} alt={title ?? ""} className="rounded-[22%]" />;
}

