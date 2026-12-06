import { ReactNode } from "react";

export interface Project {
  title: string;
  // One-line summary under the title.
  description: string;
  // Who the work was for and when, shown under the title, e.g.
  // "Client work · 2025–2026".
  context: string;
  // The result in plain words, for readers who don't know the tools. Always
  // shown; the highlights sit behind "How it's built".
  outcome?: string;
  highlights: string[];
  techUsed: string[];
  githubLink?: string;
  siteLink?: string;
  // Shown instead of "Live site", for example "npm".
  siteLabel?: string;
  // A write-up of the project, such as a blog post.
  articleLink?: string;
  // Sub-projects listed under the project, such as the platforms in one
  // client engagement.
  parts?: { name: string; description: string }[];
}

export interface Social {
  title: string;
  link: string;
  icon: ReactNode;
}
