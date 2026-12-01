import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { mono, sans } from "./fonts";
import { themeInitScript } from "./(site)/theme/theme";
import { BOOKING_URL, email } from "@/lib/socials";

export const metadata: Metadata = {
  title: "Page not found - Wubshet Zeleke",
};

// Served for any URL that doesn't match a route. It renders without the site
// layout, so it loads the fonts and theme script itself.
export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className="bg-canvas font-sans text-ink antialiased"
        suppressHydrationWarning
      >
        <main className="container-page flex min-h-dvh flex-col justify-center py-20">
          <p className="font-mono text-sm text-accent">404</p>
          <h1 className="mt-4 text-[clamp(2.5rem,7vw,4rem)] font-bold leading-[1.05] tracking-[-0.03em]">
            This page doesn&apos;t exist.
          </h1>
          <p className="mt-5 max-w-[44ch] text-lg text-muted">
            The link may be old or mistyped. Everything on the site is on the
            home page.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/"
              className="rounded-md bg-accent px-5 py-3 font-semibold text-canvas transition-colors hover:bg-ink"
            >
              Go to the home page
            </Link>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline-offset-4 hover:underline"
            >
              Book a call
            </a>
            <a
              href={email.link}
              className="font-semibold text-accent underline-offset-4 hover:underline"
            >
              Email me
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
