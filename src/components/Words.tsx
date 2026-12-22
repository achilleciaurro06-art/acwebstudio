import { Fragment, type ElementType } from "react";

/** Splits a heading into masked words for the entrance animation. The text stays readable to assistive tech. */
export default function Words({
  text,
  as: Tag = "h2",
  className,
  intro,
  id,
  accentFrom,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  id?: string;
  /** Animate on page load instead of on scroll. */
  intro?: boolean;
  /** Words from this index on are wrapped in <em> (accent colour). */
  accentFrom?: number;
}) {
  const words = text.split(" ");
  return (
    <Tag id={id} className={className} aria-label={text} data-words={intro ? "intro" : "scroll"} {...(intro ? { "data-intro": "" } : {})}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            {accentFrom !== undefined && i >= accentFrom ? (
              <span>
                <em>{w}</em>
              </span>
            ) : (
              <span>{w}</span>
            )}
          </span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </Tag>
  );
}
