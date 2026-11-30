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
  items: StackItem[];
}

interface Props {
  layers: StackLayer[];
  // Groups that aren't a layer, such as languages and tools, listed below the stack.
  extras: StackLayer[];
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
      onClick={() => select(active ? null : item.key, { scroll: !active })}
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
// drawn as stepped slabs. A technology used in a role or project filters both lists.
export default function StackDiagram({ layers, extras }: Props) {
  return (
    <figure aria-labelledby="stack-caption" className="w-full">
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
            <p className="text-sm font-semibold">{layer.name}</p>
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

      <dl className="mt-8 grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-3">
        {extras.map((group) => (
          <div key={group.name} className="contents">
            <dt className="text-sm font-semibold">{group.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item.key}>
                    <TechChip item={item} />
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <figcaption id="stack-caption" className="mt-5 text-sm text-muted">
        The layers I build, top to bottom. Select a technology to see where
        I&apos;ve used it.
      </figcaption>
    </figure>
  );
}
