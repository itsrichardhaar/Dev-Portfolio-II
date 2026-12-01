// components/TagList.tsx
type Props = { tags?: string[]; className?: string };

/** Teal pill list used for "built with" tech tags. */
export default function TagList({ tags, className = "" }: Props) {
  if (!tags?.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((t) => (
        <li
          key={t}
          className="rounded-full border border-[rgba(45,212,191,0.25)] bg-[rgba(45,212,191,0.1)] px-2.5 py-1 text-[11px] leading-none text-[rgb(94,234,212)]"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
