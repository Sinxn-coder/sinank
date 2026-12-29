"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { projects } from "../lib/content";

export function Hero() {
  const [hot, setHot] = useState<string | null>(null);
  const hero = useRef<HTMLElement>(null);

  const drift = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hero.current?.style.setProperty("--drift", String((e.clientX / window.innerWidth - 0.5) * 2));
  };

  const linkTo = (id: string) => ({
    href: `#${id}`,
    onPointerEnter: () => setHot(id),
    onPointerLeave: () => setHot(null),
    onFocus: () => setHot(id),
    onBlur: () => setHot(null),
  });

  return (
    <section className="hero" ref={hero} onPointerMove={drift}>
      <div className="hero-copy">
        <h1>
          I build{" "}
          <a className="hero-word tone-minibakes" {...linkTo("minibakes")}>websites</a>,{" "}
          <a className="hero-word tone-liblet" {...linkTo("liblet")}>apps</a> and{" "}
          <a className="hero-word tone-vaaniqa" {...linkTo("vaaniqa")}>AI&nbsp;tools</a> for any business.
        </h1>
        <p>
          I&rsquo;m Sinan K, a full-stack web and app developer in Kozhikode, Kerala, and the founder of Etriq.
        </p>
        <div className="hero-actions">
          <a className="button" href="#contact">Start a project</a>
          <a className="text-link" href="#work">See the work</a>
        </div>
      </div>

      <div className="hero-stage">
        <nav className="hero-slabs" aria-label="Projects">
          {projects.map((p) => (
            <a key={p.id} className={`hero-slab tone-${p.id}`} data-hot={hot === p.id || undefined} {...linkTo(p.id)}>
              <span>{p.name}</span>
            </a>
          ))}
        </nav>
        <Image
          className="hero-portrait"
          src="/sinan.webp"
          alt="Portrait of Sinan K, wearing glasses and a dark wool coat"
          width={1095}
          height={1100}
          preload
        />
      </div>
    </section>
  );
}
