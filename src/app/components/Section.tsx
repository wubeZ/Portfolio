import { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

// Shared frame for the page sections: same spacing, heading and intro style.
// Section headings stay at 24px, below the hero's 32px positioning line, so
// the hero reads first.
export default function Section({ id, title, intro, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="container-page border-t border-line py-16 sm:py-20"
    >
      <h2
        id={`${id}-title`}
        className="text-xl font-semibold tracking-[-0.01em] sm:text-2xl"
      >
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-[60ch] text-muted">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}
