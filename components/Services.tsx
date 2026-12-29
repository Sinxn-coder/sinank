"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { services } from "../lib/content";
import { ServiceArt } from "./ServiceArt";

export function Services() {
  const grid = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState<string[]>([]);

  useEffect(() => {
    if (!grid.current) return;
    // Each drawing waits for its own panel, so on a phone none of them play off screen.
    const observer = new IntersectionObserver(
      (entries) => {
        const arrived = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        if (!arrived.length) return;
        arrived.forEach((panel) => observer.unobserve(panel));
        setSeen((before) => [...before, ...arrived.map((panel) => (panel as HTMLElement).dataset.id!)]);
      },
      { rootMargin: "0px 0px -22% 0px" },
    );
    // Drawings hold still once mostly off screen, so they don't slow down the sections around them.
    const visible = new IntersectionObserver((entries) =>
      entries.forEach((e) => e.target.toggleAttribute("data-away", e.intersectionRatio < 0.5)),
      { threshold: 0.5 },
    );
    Array.from(grid.current.children).forEach((panel) => {
      observer.observe(panel);
      visible.observe(panel);
    });
    // Scrolling on to the next section holds them too, until the page stops moving.
    const panels = grid.current;
    let moving = false;
    let still: ReturnType<typeof setTimeout>;
    const scroll = () => {
      if (!moving) {
        const { top, bottom } = panels.getBoundingClientRect();
        if (bottom < 0 || top > 0 || bottom > window.innerHeight) return;
        moving = true;
        panels.toggleAttribute("data-hold", true);
      }
      clearTimeout(still);
      still = setTimeout(() => {
        moving = false;
        panels.removeAttribute("data-hold");
      }, 140);
    };
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      clearTimeout(still);
      window.removeEventListener("scroll", scroll);
      observer.disconnect();
      visible.disconnect();
    };
  }, []);

  const replay = (e: PointerEvent<HTMLLIElement>) => {
    const svg = e.currentTarget.querySelector("svg");
    // Finished animations drop off this list, so anything left means it is still playing.
    if (!e.currentTarget.dataset.seen || !svg || svg.getAnimations({ subtree: true }).length) return;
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
      <ul className="services-grid" ref={grid} data-seen={seen.length > 0 || undefined}>
        {services.map(({ id, title, text }) => (
          <li key={id} data-id={id} data-seen={seen.includes(id) || undefined} className={`service service-${id}`} onPointerEnter={replay}>
            <ServiceArt name={id} />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
