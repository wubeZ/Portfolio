"use client";

import { useState } from "react";
import { FiChevronRight } from "react-icons/fi";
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

// The filter above the project list, folded into one line so the work comes
// first. It opens on click, and stays open while a technology is selected
// (from a chip, a project, a role, the command menu or a ?tech= link). The
// label of each layer carries what I build there as a tooltip.
export default function StackDiagram({ layers }: Props) {
  const { selected } = useTechFilter();
  const [opened, setOpened] = useState(false);
  const open = opened || selected !== null;

  return (
    <details
      open={open}
      onToggle={(event) => setOpened(event.currentTarget.open)}
      className="group"
    >
      <summary className="hit-area -mx-1 inline-flex cursor-pointer list-none items-center gap-1.5 rounded px-1 py-2.5 text-sm font-semibold text-muted transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
        <FiChevronRight
          aria-hidden
          className="transition-transform duration-200 group-open:rotate-90 motion-reduce:transition-none"
        />
        Filter by technology
      </summary>
      <ul
        aria-label="Technologies"
        className="mt-3 flex flex-wrap gap-x-8 gap-y-4"
      >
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
    </details>
  );
}
