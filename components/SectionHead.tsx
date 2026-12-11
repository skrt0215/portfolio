import type { ReactNode } from "react";

type SectionHeadProps = {
  /** Position on the page, shown as a zero-padded label: 1 → "01". */
  index: number;
  label: string;
  title: string;
  children?: ReactNode;
};

/** Shared section header: "01 / LABEL" in mono with a hairline, then the title and an optional subline. */
const SectionHead = ({ index, label, title, children }: SectionHeadProps) => (
  <div className="section-head" data-reveal>
    <p className="eyebrow">
      <span className="eyebrow-num">{String(index).padStart(2, "0")}</span>
      <span className="eyebrow-sep">/</span>
      {label}
    </p>
    <h2 className="section-title">{title}</h2>
    {children && <p className="section-sub">{children}</p>}
  </div>
);

export default SectionHead;
