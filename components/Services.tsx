"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { services } from "../lib/content";
import { ServiceArt } from "./ServiceArt";

export function Services() {
  const grid = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!grid.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    observer.observe(grid.current);
    return () => observer.disconnect();
  }, []);

  const replay = (e: PointerEvent<HTMLLIElement>) => {
    const svg = e.currentTarget.querySelector("svg");
    // Finished animations drop off this list, so anything left means it is still playing.
    if (!seen || !svg || svg.getAnimations({ subtree: true }).length) return;
    const parts = svg.querySelectorAll<SVGElement>("*");
    parts.forEach((part) => (part.style.animation = "none"));
    svg.getBoundingClientRect(); // Flush styles so the animations start over.
    parts.forEach((part) => (part.style.animation = ""));
  };

  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="services-head">
        <h2 id="services-title">What I do</h2>
        <p>One developer for the whole thing, from the first sketch to the launch.</p>
      </div>
      <ul className="services-grid" ref={grid} data-seen={seen || undefined}>
        {services.map(({ id, title, text }) => (
          <li key={id} className={`service service-${id}`} onPointerEnter={replay}>
            <ServiceArt name={id} />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
