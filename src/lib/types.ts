import { ReactNode } from "react";

export interface Project {
  title: string;
  // One-line summary under the title.
  description: string;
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
