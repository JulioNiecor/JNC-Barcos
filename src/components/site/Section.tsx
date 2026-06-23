import type { ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";

export function Section({
  children,
  className = "",
  bleed = false,
}: {
  children: ReactNode;
  className?: string;
  bleed?: boolean;
}) {
  return (
    <section className={`${bleed ? "" : "mx-auto max-w-[1400px] px-6 lg:px-12"} ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  stagger = false,
  as: As = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: boolean;
  as?: "div" | "ul" | "ol" | "section";
}) {
  const { ref, className: rc, style } = useReveal<HTMLDivElement>({ delay, stagger });
  return (
    <As ref={ref as never} style={style} className={`${rc} ${className}`}>
      {children}
    </As>
  );
}
