"use client";

import { ReactNode } from "react";
import { usesTech } from "@/lib/tech";
import { useTechFilter } from "./TechFilter";

interface Props {
  techUsed: string[];
  className?: string;
  children: ReactNode;
}

// A timeline entry that steps back when a technology is selected and the role
// didn't use it: titles and names drop to the muted color, which still passes
// AA contrast. Opacity would make the text unreadable. Roles stay in place so
// the timeline keeps its shape.
export default function RoleItem({
  techUsed,
  className = "",
  children,
}: Props) {
  const { selected } = useTechFilter();
  const faded = selected !== null && !usesTech({ techUsed }, selected.key);

  return (
    <li
      data-faded={faded || undefined}
      className={`transition-colors duration-300 ${faded ? "text-muted [&_.text-ink]:text-muted" : ""} ${className}`}
    >
      {children}
    </li>
  );
}
