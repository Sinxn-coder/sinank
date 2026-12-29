"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { heroProjects } from "../lib/content";

const HeroSolid = dynamic(() => import("./HeroSolid").then((m) => m.HeroSolid), { ssr: false });

/** False for reduced motion, data saver and low-powered devices, which keep the flat slabs. */
const canRun3D = () => {
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !device.connection?.saveData &&
    (device.deviceMemory ?? 8) >= 4 &&
    device.hardwareConcurrency >= 4
  );
};

export function Hero() {
  const [hot, setHot] = useState<string | null>(null);
  const hero = useRef<HTMLElement>(null);
  const [solid, setSolid] = useState(false);
  const goFlat = useCallback(() => setSolid(false), []);

  // The flat slabs finish arriving first, then turn solid.
  useEffect(() => {
    if (!canRun3D()) return;
    const timer = setTimeout(() => setSolid(true), "covered" in document.documentElement.dataset ? 2700 : 1700);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    motion.addEventListener("change", goFlat);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener("change", goFlat);
    };
  }, [goFlat]);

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
          <a className="hero-word tone-chatishai" {...linkTo("chatishai")}>AI&nbsp;tools</a> for any business.
        </h1>
        <p>
          I&rsquo;m Sinan K, a web and app developer in Kozhikode and the founder of Etriq. I work with businesses in Perambra, Kozhikode and all over Kerala.
        </p>
        <div className="hero-actions">
          <a className="button" href="#contact">Start a project</a>
          <a className="text-link" href="#work">See the work</a>
        </div>
      </div>

      <div className="hero-stage">
        {solid && <HeroSolid onFail={goFlat} />}
        <nav className="hero-slabs" aria-label="Projects">
          {heroProjects.map((p) => (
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
