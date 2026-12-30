"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { projects, workOrder } from "../lib/content";

const items = workOrder.map((id) => projects.find((p) => p.id === id)!);
// Phones step through this many; the rest become short links underneath.
const onPhone = 3;

/** A pinned section: scrolling steps through the projects, each slab rising over the last. */
export function Work() {
  // -1 until the section comes into view, so the first slab rises too.
  const [active, setActive] = useState(-1);
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const shown = Math.max(active, 0);

  useEffect(() => {
    let frame = 0;
    const phone = matchMedia("(max-width: 760px)");
    const update = () => {
      frame = 0;
      const el = track.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const count = phone.matches ? onPhone : items.length;
      const position = (-top / (height - window.innerHeight)) * count;
      const index = Math.min(Math.max(Math.floor(position), 0), count - 1);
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

  // Tabbing to a folded project brings it on stage.
  const bringUp = (i: number) => {
    if (i !== shown) document.getElementById(items[i].id)?.scrollIntoView({ behavior: "instant" });
  };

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
    <>
    <section
      id="work"
      className="work"
      ref={track}
      aria-labelledby="work-title"
      style={{ "--all": items.length, "--few": onPhone } as CSSProperties}
    >
      {items.map((p, i) => (
        <span key={p.id} id={p.id} className="work-stop" data-extra={i >= onPhone || undefined} style={{ "--i": i } as CSSProperties} />
      ))}
      <div className="work-pin">
        <div className="work-text">
          <h2 id="work-title">Selected work</h2>
          {/* On phones only one project shows at a time, so these say where you are. */}
          <div className="work-bars" aria-hidden="true">
            {items.map((p, i) => (
              <a key={p.id} href={`#${p.id}`} tabIndex={-1} className={`tone-${p.id}`} data-extra={i >= onPhone || undefined} data-state={i < shown ? "done" : i === shown ? "now" : undefined}>
                <span />
              </a>
            ))}
          </div>
          <ol className="work-list">
            {items.map((p, i) => (
              <li key={p.id} className={`tone-${p.id}`} data-active={shown === i || undefined} data-extra={i >= onPhone || undefined}>
                <h3>
                  <a href={`#${p.id}`} aria-current={shown === i || undefined}>{p.name}</a>
                </h3>
                <div className="work-detail">
                  <div>
                    <p>{p.summary}</p>
                    <p className="work-stack">{p.stack}</p>
                    <Link
                      className="text-link"
                      href={`/work/${p.id}`}
                      aria-label={`See the project: ${p.name}`}
                      onFocus={() => bringUp(i)}
                    >
                      See the project
                    </Link>
                    {p.link.href ? <a
                      className="text-link"
                      href={p.link.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${p.link.label}: ${p.name}`}
                      data-umami-event="Project link"
                      data-umami-event-project={p.name}
                      onFocus={() => bringUp(i)}
                    >
                      {p.link.label}
                    </a> : <span className="work-soon">{p.link.label}</span>}
                  </div>
                </div>
                <span className="work-progress" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
        <div className="work-stage" ref={stage} onPointerMove={tilt} onPointerLeave={settle}>
          {items.map((p, i) => (
            <div key={p.id} className={`work-slab tone-${p.id}`} data-up={i <= active || undefined} data-extra={i >= onPhone || undefined} aria-hidden={i !== shown}>
              <Link href={`/work/${p.id}`} tabIndex={-1}>
                <Image src={p.image} alt={p.alt} width={1280} height={800} loading="eager" fetchPriority="low" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
    <div className="work-more">
      <h3>More projects</h3>
      <ul>
        {items.slice(onPhone).map((p) => (
          <li key={p.id} className={`tone-${p.id}`}>
            <Link href={`/work/${p.id}`}>
              <strong>{p.name}</strong>
              <span>{p.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
}
