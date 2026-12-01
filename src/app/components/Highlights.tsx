// Short bullet list used by roles and project cards.
export default function Highlights({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={`space-y-1.5 leading-relaxed text-muted ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1 before:rounded-full before:bg-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
