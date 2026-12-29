"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Marks its box with data-seen once a good part of it is on screen, so its animation starts then. */
export function Reveal({ className, children }: { className?: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      watch.disconnect();
    }, { threshold: 0.4, rootMargin: "0px 0px -8% 0px" });
    watch.observe(box.current!);
    return () => watch.disconnect();
  }, []);

  return <div ref={box} className={className} data-seen={seen || undefined}>{children}</div>;
}
