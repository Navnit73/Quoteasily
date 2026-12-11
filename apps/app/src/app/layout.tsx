import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const sans = Instrument_Sans({ variable: "--font-sans", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono-face", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "QuoteEasily", template: "%s · QuoteEasily" },
  description: "Quotes for contractors: build on your phone, send before you leave, get signed and paid.",
  robots: { index: false, follow: false },
  applicationName: "QuoteEasily",
};

export const viewport: Viewport = { themeColor: "#0f1729", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh antialiased">
        {/* Light by default; apply a saved dark choice before paint (ThemeToggle writes it) */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}" }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
