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
}

function TechChip({ item }: { item: StackItem }) {
  const { selected, select, getUsage } = useTechFilter();
  const usage = getUsage(item.key);
  const base =
    "rounded-md px-2.5 py-1 font-mono text-[0.8125rem] leading-5 transition-colors";

  // A skill no role or project lists yet. It looks like the others but has
  // nothing to filter, so it isn't a button.
  if (!usage) {
    return (
      <span
        className={`${base} inline-block border border-line bg-canvas text-ink`}
      >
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
          ? "border-accent bg-accent text-canvas"
          : "border-line bg-canvas text-ink hover:border-accent hover:text-accent"
      }`}
    >
      {item.label}
    </button>
  );
}

// The hero's picture of "full-stack": the layers worked in, top to bottom,
// drawn as stepped slabs. Selecting a technology filters roles and projects in
// place; the summary bar at the bottom of the screen links to the results.
export default function StackDiagram({ layers }: Props) {
  return (
    <figure aria-labelledby="stack-caption" className="w-full">
      <figcaption id="stack-caption" className="mb-5 text-sm text-muted">
        Select a technology to see where I&apos;ve used it.
      </figcaption>
      <ol className="space-y-5">
        {layers.map((layer, index) => (
          <li
            key={layer.name}
            style={
              {
                "--step": index,
                animationDelay: `${150 + index * 140}ms`,
              } as CSSProperties
            }
            className="relative ml-[calc(var(--step)*1.5rem)] rounded-xl border border-line bg-surface p-4 shadow-[0_6px_0_0_var(--line)] motion-safe:animate-slab-in sm:ml-[calc(var(--step)*2.25rem)] sm:p-5"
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
