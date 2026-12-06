"use client";

import { CSSProperties } from "react";
import { describeUsage } from "@/lib/tech";
import { useTechFilter } from "./TechFilter";

export interface StackItem {
  key: string;
  label: string;
}

export interface StackLayer {
  name: string;
  // What I deliver at this layer, in plain words.
  builds: string;
  items: StackItem[];
}

interface Props {
  layers: StackLayer[];
  // "column" steps the slabs down and to the right (the hero). "row" sets
  // them side by side, stepping down, as a filter above the project list.
  layout?: "column" | "row";
}

function TechChip({ item }: { item: StackItem }) {
  const { selected, select, getUsage } = useTechFilter();
  const usage = getUsage(item.key);
  const base =
    "rounded-md px-2.5 py-1.5 font-mono text-[0.8125rem] leading-5 transition-colors";

  // A skill no role or project lists yet. It looks like the others but has
  // nothing to filter, so it isn't a button.
  if (!usage) {
    return (
      <span className={`${base} inline-block border border-line text-ink`}>
        {item.label}
      </span>
    );
  }
  const active = selected?.key === item.key;
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => select(active ? null : item.key)}
      aria-label={`${item.label}, used in ${describeUsage(usage)}`}
      className={`${base} border ${
        active
          ? "border-accent text-accent"
          : "border-line text-ink hover:border-ink"
      }`}
    >
      {item.label}
    </button>
  );
}

// The layers I work in, drawn as stepped slabs above the project list.
// Selecting a technology filters roles and projects in place; the summary bar
// at the bottom of the screen links to the results.
export default function StackDiagram({ layers, layout = "column" }: Props) {
  const row = layout === "row";
  return (
    <figure aria-labelledby="stack-caption" className="w-full">
      <figcaption id="stack-caption" className="mb-5 text-sm text-muted">
        Select a technology to see where I&apos;ve used it.
      </figcaption>
      <ol
        className={
          row
            ? "grid gap-5 md:grid-cols-3 md:items-start md:gap-4"
            : "space-y-5"
        }
      >
        {layers.map((layer, index) => (
          <li
            key={layer.name}
            style={
              {
                "--step": index,
                animationDelay: `${150 + index * 140}ms`,
              } as CSSProperties
            }
            className={`relative rounded-xl border border-line bg-surface p-4 motion-safe:animate-slab-in sm:p-5 ${
              row
                ? "ml-[calc(var(--step)*1.5rem)] md:ml-0 md:mt-[calc(var(--step)*0.75rem)]"
                : "ml-[calc(var(--step)*1.5rem)] sm:ml-[calc(var(--step)*2.25rem)]"
            }`}
          >
            <p className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="text-sm font-semibold">{layer.name}</span>
              <span className="text-[0.8125rem] text-muted">
                {layer.builds}
              </span>
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {layer.items.map((item) => (
                <li key={item.key}>
                  <TechChip item={item} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </figure>
  );
}
