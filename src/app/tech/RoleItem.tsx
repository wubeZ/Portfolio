"use client";

import { ReactNode } from "react";
import { usesTech } from "@/lib/tech";
import { useTechFilter } from "./TechFilter";
import { filterTransition } from "./transitionName";

interface Props {
  techUsed: string[];
  // Unique on the page, for the filter's view transition.
  name: string;
  className?: string;
  children: ReactNode;
}

// A timeline entry that steps back when a technology is selected and the role
// didn't use it: it shrinks to its title, company and dates, in the muted
// color, which still passes AA contrast. Roles stay in place so the timeline
// keeps its shape.
export default function RoleItem({
  techUsed,
  name,
  className = "",
  children,
}: Props) {
  const { selected } = useTechFilter();
  const faded = selected !== null && !usesTech({ techUsed }, selected.key);

  return (
    <li
      style={filterTransition(`role ${name}`)}
      data-faded={faded || undefined}
      className={`transition-colors duration-300 ${faded ? "text-muted [&_.role-details]:hidden [&_.text-ink]:text-muted" : ""} ${className}`}
    >
      {children}
    </li>
  );
}
