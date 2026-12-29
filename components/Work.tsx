"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { projects, workOrder } from "../lib/content";

const items = workOrder.map((id) => projects.find((p) => p.id === id)!);

/** A pinned section: scrolling steps through the projects, each slab rising over the last. */
export function Work() {
  // -1 until the section comes into view, so the first slab rises too.
  const [active, setActive] = useState(-1);
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const shown = Math.max(active, 0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = track.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const position = (-top / (height - window.innerHeight)) * items.length;
      const index = Math.min(Math.max(Math.floor(position), 0), items.length - 1);
      setActive(top > window.innerHeight * 0.55 ? -1 : index);
      el.style.setProperty("--step", String(Math.min(Math.max(position - index, 0), 1)));
    };
    const request = () => {
      frame ||= requestAnimationFrame(update);
    };
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    stage.current?.style.setProperty("--tilt-y", `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
    stage.current?.style.setProperty("--tilt-x", `${((e.clientY - r.top) / r.height - 0.5) * -7}deg`);
  };
  const settle = () => {
    stage.current?.style.setProperty("--tilt-x", "0deg");
    stage.current?.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <section
      id="work"
      className="work"
      ref={track}
      aria-labelledby="work-title"
      style={{ "--count": items.length } as CSSProperties}
    >
      {items.map((p, i) => (
        <span key={p.id} id={p.id} className="work-stop" style={{ "--i": i } as CSSProperties} />
      ))}
      <div className="work-pin">
        <div className="work-text">
          <h2 id="work-title">Selected work</h2>
          <ol className="work-list">
            {items.map((p, i) => (
              <li key={p.id} className={`tone-${p.id}`} data-active={shown === i || undefined}>
                <h3>
                  <a href={`#${p.id}`} aria-current={shown === i || undefined}>{p.name}</a>
                </h3>
                <div className="work-detail">
                  <div>
                    <p>{p.summary}</p>
                    <p className="work-stack">{p.stack}</p>
                    <a
                      className="text-link"
                      href={p.link.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${p.link.label}: ${p.name}`}
                      onFocus={() => {
                        // Tabbing to a folded project brings it on stage.
                        if (i !== shown) document.getElementById(p.id)?.scrollIntoView({ behavior: "instant" });
                      }}
                    >
                      {p.link.label}
                    </a>
                  </div>
                </div>
                <span className="work-progress" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
        <div className="work-stage" ref={stage} onPointerMove={tilt} onPointerLeave={settle}>
          {items.map((p, i) => (
            <div key={p.id} className={`work-slab tone-${p.id}`} data-up={i <= active || undefined} aria-hidden={i !== shown}>
              <Image src={p.image} alt={p.alt} width={1280} height={800} loading="eager" fetchPriority="low" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
