"use client";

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
    "hit-area rounded-md px-2.5 py-1.5 font-mono text-[0.8125rem] leading-5 transition-colors";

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

// The filter above the project list: the core stack as one light row of
// chips, grouped by layer. Each layer's label carries what I build there as
// a tooltip. Selecting a technology filters roles and projects in place; the
// summary bar at the bottom of the screen links to the results.
export default function StackDiagram({ layers }: Props) {
  return (
    <div role="group" aria-labelledby="stack-caption">
      <p id="stack-caption" className="text-sm text-muted">
        Filter by technology to see where I&apos;ve used it.
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-4">
        {layers.map((layer) => (
          <li key={layer.name} className="flex flex-wrap items-center gap-2">
            <span
              title={layer.builds}
              className="mr-1 text-sm font-medium text-muted"
            >
              {layer.name}
            </span>
            <ul className="flex flex-wrap gap-1.5">
              {layer.items.map((item) => (
                <li key={item.key}>
                  <TechChip item={item} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
