import type { Experience } from "./experience";
import { Project } from "./types";

// Projects and skills spell some tools differently. Map variants to one key.
const ALIASES: Record<string, string> = {
  "react.js": "react",
  reactjs: "react",
  "planetscale (mysql)": "mysql",
  "github action": "github actions",
};

// Preferred display names for keys whose stored spelling varies.
const LABELS: Record<string, string> = {
  react: "React",
  typescript: "TypeScript",
  javascript: "JavaScript",
  mysql: "MySQL",
  "github actions": "GitHub Actions",
};

export function techKey(name: string): string {
  const key = name.trim().toLowerCase();
  return ALIASES[key] ?? key;
}

export function techLabel(name: string): string {
  return LABELS[techKey(name)] ?? name.trim();
}

export function usesTech(item: { techUsed: string[] }, key: string): boolean {
  return item.techUsed.some((tech) => techKey(tech) === key);
}

export interface TechCount {
  key: string;
  label: string;
  count: number;
}

// Number of projects per technology, most used first.
export function countProjectsByTech(projects: Project[]): TechCount[] {
  const counts = new Map<string, TechCount>();
  for (const project of projects) {
    for (const key of new Set(project.techUsed.map(techKey))) {
      const name = project.techUsed.find((tech) => techKey(tech) === key)!;
      const entry = counts.get(key) ?? {
        key,
        label: techLabel(name),
        count: 0,
      };
      entry.count += 1;
      counts.set(key, entry);
    }
  }
  return [...counts.values()].sort(
    (a, b) => b.count - a.count || a.label.localeCompare(b.label),
  );
}

export interface TechUsage {
  key: string;
  label: string;
  roles: number;
  projects: number;
}

// How many roles and projects use each technology, most used first.
export function countTechUsage(
  roles: Experience[],
  projects: Project[],
): TechUsage[] {
  const usage = new Map<string, TechUsage>();
  const add = (
    items: { techUsed: string[] }[],
    field: "roles" | "projects",
  ) => {
    for (const item of items) {
      for (const name of item.techUsed) {
        const key = techKey(name);
        const entry = usage.get(key) ?? {
          key,
          label: techLabel(name),
          roles: 0,
          projects: 0,
        };
        usage.set(key, entry);
      }
      for (const key of new Set(item.techUsed.map(techKey))) {
        usage.get(key)![field] += 1;
      }
    }
  };
  add(roles, "roles");
  add(projects, "projects");
  return [...usage.values()].sort(
    (a, b) =>
      b.roles + b.projects - (a.roles + a.projects) ||
      a.label.localeCompare(b.label),
  );
}

export function plural(count: number, word: string): string {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

// "4 roles, 5 projects", leaving out a zero count.
export function describeUsage(
  usage: Pick<TechUsage, "roles" | "projects">,
): string {
  return [
    usage.roles && plural(usage.roles, "role"),
    usage.projects && plural(usage.projects, "project"),
  ]
    .filter(Boolean)
    .join(", ");
}
