"use client";

import { useTechFilter } from "./TechFilter";

// Announces how many roles match the selected technology. The line keeps its
// height when empty, so selecting a technology doesn't shift the timeline.
export default function ExperienceStatus({ total }: { total: number }) {
  const { selected } = useTechFilter();

  let text = "";
  if (selected) {
    text =
      selected.roles > 0
        ? `${selected.roles} of ${total} roles used ${selected.label}.`
        : `No roles list ${selected.label}. It's used in projects below.`;
  }

  return (
    <p role="status" className="-mt-6 mb-6 min-h-6 text-sm text-muted">
      {text}
    </p>
  );
}
