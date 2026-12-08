"use client";

import { useInView } from "@/hooks/useInView";

export default function Section({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  const { ref, isVisible } = useInView();

  return (
    <section
      id={id}
      ref={ref}
      className={`mx-auto max-w-[1120px] px-6 py-20 md:px-8 md:py-24 section-animate ${isVisible ? "visible" : ""}`}
    >
      <div className="mb-10 flex items-baseline gap-3 border-b border-line pb-4">
        <span className="font-mono text-xs text-muted tabular-nums">{number}</span>
        <h2 className="text-[28px] font-medium leading-[1.15] tracking-[-0.01em]">{title}</h2>
      </div>
      {children}
    </section>
  );
}
