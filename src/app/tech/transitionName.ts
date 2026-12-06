import { CSSProperties } from "react";

// Names an element for the filter's view transition (see moveTo in
// TechFilter.tsx), so the browser can move it from its old place to its new
// one. Names must be unique on the page.
export function filterTransition(name: string): CSSProperties {
  return {
    viewTransitionName: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    viewTransitionClass: "filter-item",
  } as CSSProperties;
}
