"use client";

import { ReactNode } from "react";
import { usesTech } from "@/lib/tech";
import { useTechFilter } from "./TechFilter";

interface Props {
  techUsed: string[];
  className?: string;
  children: ReactNode;
}

// A timeline entry that fades when a technology is selected and the role
// didn't use it. Faded roles stay in place so the timeline keeps its shape.
export default function RoleItem({
  techUsed,
  className = "",
  children,
}: Props) {
  const { selected } = useTechFilter();
  const faded = selected !== null && !usesTech({ techUsed }, selected.key);

  return (
    <li
      className={`transition-opacity duration-300 ${faded ? "opacity-35" : ""} ${className}`}
    >
      {children}
    </li>
  );
}
