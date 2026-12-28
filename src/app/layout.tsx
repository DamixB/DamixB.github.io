import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://damixb.github.io"),
  title: "DamixB — Aplikacje, narzędzia i strony WWW",
  description:
    "Katalog aplikacji desktopowych, narzędzi webowych i stron internetowych wydawcy DamixB.",
  keywords: [
    "DamixB",
    "AutoPrint",
    "aplikacje Windows",
    "narzędzia webowe",
    "kalkulatory",
    "strony WWW",
  ],
  authors: [{ name: "DamixB", url: "https://damixb.github.io" }],
  creator: "DamixB",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "DamixB — Aplikacje, narzędzia i strony WWW",
    description:
      "Niezależne aplikacje desktopowe, narzędzia webowe i strony internetowe.",
    url: "https://damixb.github.io",
    siteName: "damixb.github.io",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DamixB — Aplikacje, narzędzia i strony WWW",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DamixB — Aplikacje, narzędzia i strony WWW",
    description:
      "Niezależne aplikacje desktopowe, narzędzia webowe i strony internetowe.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col"
        style={{
          fontFamily:
            '"SF Pro Display", "SF Pro Text", system-ui, -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif',
        }}
      >
        {/* Skip-to-content — accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
          style={{
            background: "var(--accent-blue)",
            color: "#fff",
          }}
        >
          Przejdź do treści
        </a>
        {children}
      </body>
    </html>
  );
}
