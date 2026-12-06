import "./globals.css";
import type { Metadata, Viewport } from "next";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { themeInitScript } from "./theme/theme";
import { mono, sans } from "./fonts";
import { SITE_URL } from "@/lib/site";

const TITLE = "Wubshet Zeleke - Full-stack engineer";
const DESCRIPTION =
  "Full-stack engineer for SaaS founders and growing businesses. SvelteKit, TypeScript and PostgreSQL. Top Rated Plus on Upwork.";

// Browser toolbar color, matching the canvas color of each theme.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0d" },
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: TITLE,
  description: DESCRIPTION,
  // The image comes from opengraph-image.tsx next to this file.
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Wubshet Zeleke",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The init script sets data-theme on <html> before hydration.
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      {/* Extensions such as Grammarly add attributes to <body> before hydration. */}
      <body
        className="bg-canvas text-ink font-sans antialiased"
        suppressHydrationWarning
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
