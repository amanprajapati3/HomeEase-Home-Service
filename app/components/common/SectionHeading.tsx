import type { ReactNode } from "react";
import ScrollReveal from "./ScrollReveal";

type SectionHeadingProps = {
  badge: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  animate?: boolean;
};

export default function SectionHeading({
  badge,
  title,
  description,
  align = "left",
  animate = true,
}: SectionHeadingProps) {
  const content = (
    <>
      <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3.5 py-1.5 text-sm font-bold text-[#17477b]">
        <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
        {badge}
      </span>
      <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#12355d] sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-base leading-6 text-slate-800  sm:leading-6">
          {description}
        </p>
      )}
    </>
  );

  const className = align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl";

  if (!animate) {
    return <div className={className}>{content}</div>;
  }

  return (
    <ScrollReveal variant="up" className={className}>
      {content}
    </ScrollReveal>
  );
}
