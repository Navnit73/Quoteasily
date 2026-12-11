// The Quoteasily mark (document with quote marks and a lightning badge). One source image for every size:
// src/app/icon.png (256), apple-icon.png, favicon.ico, public/logo.png (512, schema and OG cards) and public/brand/logo.webp. apps/app uses the same files.
export function Mark({ size = 32, title }: { size?: number; title?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/logo.webp" width={size} height={size} alt={title ?? ""} />;
}

