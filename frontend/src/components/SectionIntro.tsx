import type { ReactNode } from "react";

export function SectionIntro({
  id,
  eyebrow,
  title,
  text,
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  text?: string;
}) {
  return (
    <div className="section-intro">
      <p className="eyebrow"><span /> {eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}
