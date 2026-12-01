import { ReactNode } from "react";

export interface Project {
  title: string;
  // One-line summary under the title.
  description: string;
  highlights: string[];
  // Featured projects show as large cards with a screenshot.
  featured: boolean;
  techUsed: string[];
  githubLink?: string;
  siteLink?: string;
  // Shown instead of "Live site", for example "npm".
  siteLabel?: string;
  // A write-up of the project, such as a blog post.
  articleLink?: string;
  // A file in public/projects/.
  screenshot?: { src: string; alt: string };
}

export interface Social {
  title: string;
  link: string;
  icon: ReactNode;
}
