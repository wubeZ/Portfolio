"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import { TechUsage } from "@/lib/tech";

const PARAM = "tech";
const CHANGE_EVENT = "techfilterchange";

interface TechFilterValue {
  // The selected technology, or null. An unknown ?tech= value counts as none.
  selected: TechUsage | null;
  // Every technology used in a role or project, most used first.
  usage: TechUsage[];
  getUsage: (key: string) => TechUsage | undefined;
  // With scroll, the page moves to the first section that uses the technology.
  select: (key: string | null, options?: { scroll?: boolean }) => void;
}

const TechFilterContext = createContext<TechFilterValue | null>(null);

// The ?tech= query parameter is the source of truth, so a filtered view can be
// shared as a link and survives a reload.
function readSelected(): string | null {
  return (
    new URLSearchParams(window.location.search).get(PARAM)?.toLowerCase() ??
    null
  );
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("popstate", onChange);
  };
}

// Changes the filter inside a view transition, so the projects and roles that
// stay move to their new places instead of jumping. Skipped where the browser
// has no view transitions or the visitor prefers reduced motion.
function moveTo(key: string | null) {
  if (
    !document.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    writeSelected(key);
    return;
  }
  document.startViewTransition(() => flushSync(() => writeSelected(key)));
}

function writeSelected(key: string | null) {
  const url = new URL(window.location.href);
  if (key) url.searchParams.set(PARAM, key);
  else url.searchParams.delete(PARAM);
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Shares the selected technology between the hero, the experience timeline,
// the project list, the summary bar and the command menu.
export function TechFilterProvider({
  usage,
  children,
}: {
  usage: TechUsage[];
  children: ReactNode;
}) {
  // The page is prerendered without a selection, so the server snapshot is null.
  const selectedKey = useSyncExternalStore(subscribe, readSelected, () => null);

  // Esc clears the filter, except while a dialog (the command menu) is open,
  // since Esc closes that first.
  useEffect(() => {
    if (!selectedKey) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.querySelector("dialog[open]")) {
        moveTo(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedKey]);

  const byKey = useMemo(
    () => new Map(usage.map((tech) => [tech.key, tech])),
    [usage],
  );
  const getUsage = useCallback((key: string) => byKey.get(key), [byKey]);

  const select = useCallback<TechFilterValue["select"]>(
    (key, options) => {
      // Scrolling during a transition would move the snapshots too, so a
      // selection that scrolls to its section switches at once.
      if (!options?.scroll) return moveTo(key);
      writeSelected(key);
      const tech = key ? byKey.get(key) : undefined;
      const section = tech && tech.roles > 0 ? "experience" : "projects";
      document.getElementById(section)?.scrollIntoView();
    },
    [byKey],
  );

  const value = useMemo(
    () => ({
      selected: selectedKey ? (byKey.get(selectedKey) ?? null) : null,
      usage,
      getUsage,
      select,
    }),
    [selectedKey, byKey, usage, getUsage, select],
  );

  return (
    <TechFilterContext.Provider value={value}>
      {children}
    </TechFilterContext.Provider>
  );
}

export function useTechFilter(): TechFilterValue {
  const value = useContext(TechFilterContext);
  if (!value) throw new Error("useTechFilter needs a TechFilterProvider");
  return value;
}
