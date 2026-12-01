import type { Metadata } from "next";
import Link from "next/link";
import { BOOKING_URL, email } from "@/lib/socials";

export const metadata: Metadata = {
  title: "Page not found - Wubshet Zeleke",
};

// Shown for any URL that doesn't match a page, inside the site layout.
export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70dvh] flex-col justify-center py-20">
      <h1 className="text-[clamp(2.25rem,5vw,3rem)] font-bold leading-[1.05] tracking-[-0.03em]">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-5 max-w-[44ch] text-lg text-muted">
        The link may be old or mistyped. Everything on the site is on the home
        page.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link
          href="/"
          className="rounded-md bg-ink px-5 py-3 font-semibold text-canvas transition-colors hover:bg-ink/85"
        >
          Go to the home page
        </Link>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
        >
          Book a call
        </a>
        <a
          href={email.link}
          className="font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
        >
          Email me
        </a>
      </div>
    </section>
  );
}
