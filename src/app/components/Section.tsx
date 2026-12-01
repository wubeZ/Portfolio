import { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

// Shared frame for the page sections: same spacing, heading and intro style.
// Prose blocks (intros, About, Contact, project text) share max-w-xl (576px),
// so their right edges line up.
// Section headings are 24px on phones and 28px on desktop: above project
// titles (20px) and below the hero's positioning line (32px).
export default function Section({ id, title, intro, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="container-page border-t border-line py-16 sm:py-20"
    >
      <h2
        id={`${id}-title`}
        className="text-2xl font-semibold tracking-[-0.01em] sm:text-[1.75rem]"
      >
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-xl text-muted">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}
