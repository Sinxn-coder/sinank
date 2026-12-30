"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { projects, reviews } from "../lib/content";
import { useSeen } from "../lib/useSeen";

const showDrafts = process.env.NODE_ENV === "development";
const cards = reviews
  .filter((r) => r.quote.trim() || showDrafts)
  .map((r) => ({ ...r, platform: projects.find((p) => p.id === r.project)! }));
const count = cards.length;

/** Steps from the front card, going whichever way round is shorter. */
const distance = (i: number, active: number) => {
  const d = (i - active + count) % count;
  return d > count / 2 ? d - count : d;
};

/** Reviews on solid slabs in a 3D ring: drag, use the arrows, or pick a platform. */
export function Reviews() {
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState(0);
  const start = useRef<number | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const names = useRef<HTMLUListElement>(null);
  const seen = useSeen(stage);

  // On phones the names are one swipeable row: keep the current one in the middle.
  useEffect(() => {
    const row = names.current;
    const name = row?.children[active] as HTMLElement | undefined;
    if (!row || !name) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({ left: name.offsetLeft - (row.clientWidth - name.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" });
  }, [active]);

  if (!count) return null;

  const step = (by: number) => setActive((active + by + count) % count);
  const front = () => stage.current!.querySelector("[data-front]")!.getBoundingClientRect();

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (count < 2 || !e.isPrimary || e.button !== 0) return;
    start.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (start.current !== null) {
      setDrag(Math.min(Math.max((e.clientX - start.current) / (window.innerWidth * 0.5), -1), 1));
    } else if (e.pointerType === "mouse") {
      const r = e.currentTarget.getBoundingClientRect();
      stage.current?.style.setProperty("--turn", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
      stage.current?.style.setProperty("--nod", `${((e.clientY - r.top) / r.height - 0.5) * -6}deg`);
    }
  };
  const release = (e: PointerEvent) => {
    if (start.current === null) return;
    const travelled = Math.abs(e.clientX - start.current);
    start.current = null;
    if (Math.abs(drag) > 0.12) step(drag < 0 ? 1 : -1);
    else if (travelled < 6) {
      // A tap beside the front slab brings that neighbour round.
      if (e.clientX < front().left) step(-1);
      else if (e.clientX > front().right) step(1);
    }
    setDrag(0);
  };
  const settle = () => {
    stage.current?.style.setProperty("--turn", "0deg");
    stage.current?.style.setProperty("--nod", "0deg");
  };

  return (
    <section id="reviews" className="reviews" aria-labelledby="reviews-title">
      <div className="reviews-head">
        <h2 id="reviews-title">What clients say</h2>
        {count > 1 && (
          <div className="reviews-arrows">
            <button type="button" aria-label="Previous review" onClick={() => step(-1)}>
              <FiArrowLeft aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next review" onClick={() => step(1)}>
              <FiArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div
        className="ring-view"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={settle}
      >
        <div className="ring" ref={stage} data-seen={seen || undefined} data-dragging={drag !== 0 || undefined}>
          {cards.map((c, i) => {
            const d = distance(i, active);
            const at = d + drag;
            const text = c.quote || `Draft: the ${c.platform.name} review goes here, in the client's own words. Hidden on the live site until you add it.`;
            return (
              <figure
                key={c.project}
                className={`review tone-${c.project}`}
                data-front={d === 0 || undefined}
                data-long={text.length > 150 || undefined}
                inert={d !== 0}
                style={{ "--at": at, "--off": Math.abs(at) } as CSSProperties}
              >
                <span className="review-top" aria-hidden="true" />
                <div className="review-words">
                  <svg className="review-mark" viewBox="0 0 64 44" aria-hidden="true">
                    <path d="M12 0H30L22 44H0Z" />
                    <path d="M44 0H62L54 44H32Z" />
                  </svg>
                  <blockquote>
                    {text.split(/\s+/).map((word, n) => (
                      <span key={n} style={{ "--w": n } as CSSProperties}>{word} </span>
                    ))}
                  </blockquote>
                  <figcaption>
                    <strong>{c.name || c.platform.name}</strong>
                    {c.name && <span>{c.role || c.platform.name}</span>}
                  </figcaption>
                </div>
                <Image className="review-shot" src={c.platform.image} alt="" width={1280} height={800} draggable={false} />
              </figure>
            );
          })}
        </div>
      </div>

      {count > 1 && (
        <ul className="reviews-names" ref={names}>
          {cards.map((c, i) => (
            <li key={c.project} className={`tone-${c.project}`}>
              <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{c.platform.name}</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
