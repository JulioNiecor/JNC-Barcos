import { useEffect, useRef, useState, type CSSProperties } from "react";

type Options = {
  threshold?: number;
  /** Delay in ms before the reveal transition starts. */
  delay?: number;
  /** Use the stagger-children utility instead of a single reveal. */
  stagger?: boolean;
};

export function useReveal<T extends HTMLElement = HTMLDivElement>(options: Options | number = {}) {
  const opts: Options = typeof options === "number" ? { threshold: options } : options;
  const { threshold = 0.15, delay = 0, stagger = false } = opts;

  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            obs.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: "0px 0px -10% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, visible]);

  const base = stagger ? "stagger-children" : "reveal";
  const className = `${base} ${visible ? "is-visible" : ""}`.trim();
  const style: CSSProperties = delay ? { ["--reveal-delay" as never]: `${delay}ms` } : {};

  return { ref, className, style, visible };
}
