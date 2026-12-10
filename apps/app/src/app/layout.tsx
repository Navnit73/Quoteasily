import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "QuoteEasily", template: "%s · QuoteEasily" },
  description: "Quotes for contractors: build on your phone, send before you leave, get signed and paid.",
  robots: { index: false, follow: false },
  applicationName: "QuoteEasily",
};

export const viewport: Viewport = { themeColor: "#2563eb", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-dvh antialiased">
        {/* Respect the OS dark-mode setting without a flash */}
        <script dangerouslySetInnerHTML={{ __html: "if(matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.classList.add('dark')" }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
