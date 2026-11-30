import { IBM_Plex_Mono, Schibsted_Grotesk } from "next/font/google";

// Shared by the site layout and the 404 page, which renders without a layout.
export const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
});

export const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});
