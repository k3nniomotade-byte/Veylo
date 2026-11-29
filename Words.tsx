import { createElement, Fragment, type ReactNode } from "react";

/**
 * Splits a headline into masked words for the reveal animation.
 * Markup in `text`: wrap italic parts in *asterisks*, use "\n" for a line break.
 */
export function Words({
  text,
  as = "h2",
  mode = "scroll",
  className,
  style,
  id,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  mode?: "scroll" | "load";
  className?: string;
  style?: React.CSSProperties;
  id?: string;
}) {
  let i = 0;
  const lines = text.split("\n");
  const out: ReactNode[] = [];
  lines.forEach((line, li) => {
    const parts = line.split("*");
    parts.forEach((part, pi) => {
      const words = part.split(/(\s+)/).filter(Boolean).map((w, wi) =>
        /^\s+$/.test(w) ? (
          " "
        ) : (
          <span className="w" key={`${li}-${pi}-${wi}`} aria-hidden="true">
            <span style={{ ["--i" as string]: i++ } as React.CSSProperties}>{w}</span>
          </span>
        ),
      );
      out.push(pi % 2 === 1 ? <em key={`e${li}-${pi}`}>{words}</em> : <Fragment key={`f${li}-${pi}`}>{words}</Fragment>);
    });
    if (li < lines.length - 1) out.push(<br key={`br${li}`} />);
  });
  const plain = text.replace(/\*/g, "").replace(/\n/g, " ");
  return createElement(
    as,
    { className, style, id, "data-words": mode, "aria-label": plain },
    out,
  );
}

/** A paragraph whose words light up line by line as it scrolls through the viewport. */
export function Lit({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  return (
    <p className={className} style={style} data-lit="">
      {text.split(/(\s+)/).map((w, i) => (/^\s+$/.test(w) ? " " : <span className="lw" key={i}>{w}</span>))}
    </p>
  );
}
