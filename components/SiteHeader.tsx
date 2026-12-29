"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const links = [
  ["work", "Work", "minibakes"],
  ["services", "Services", "aynal"],
  ["about", "About", "chatishai"],
  ["blogs", "Blog", "devdeck"],
  ["contact", "Contact", "liblet"],
] as const;

/** Tucks away while reading down, returns on the way up. The slab marks the current section. */
export function SiteHeader({ home = false }: { home?: boolean }) {
  const blog = usePathname().startsWith("/blogs");
  const [reached, setReached] = useState<string | null>(null);
  const current = blog ? "blogs" : reached;
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  const [slab, setSlab] = useState({ left: 0, width: 0 });
  const nav = useRef<HTMLElement>(null);
  // Set while a menu link is scrolling the page, so the bar doesn't cover where it lands.
  const jumping = useRef(false);
  const marked = hovered ?? current;

  useEffect(() => {
    let frame = 0;
    let last = window.scrollY;
    let settled: ReturnType<typeof setTimeout>;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 80) setAway(false);
      else if (jumping.current || y > last + 4) setAway(true);
      else if (y < last - 4) setAway(false);
      last = y;
      const passed = links.filter(([id]) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top < window.innerHeight * 0.4;
      });
      setReached(passed.at(-1)?.[0] ?? null);
    };
    const request = () => {
      frame ||= requestAnimationFrame(update);
      clearTimeout(settled);
      settled = setTimeout(() => { jumping.current = false; }, 500);
    };
    request();
    window.addEventListener("scroll", request, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settled);
      window.removeEventListener("scroll", request);
    };
  }, []);

  useEffect(() => {
    const place = () => {
      const link = marked && nav.current?.querySelector<HTMLElement>(`[data-id="${marked}"]`);
      if (link) setSlab({ left: link.offsetLeft, width: link.offsetWidth });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [marked]);

  const name = (
    <>
      <span className="site-mark" aria-hidden="true"><i /><i /><i /><i /><i /></span>
      Sinan K
    </>
  );

  return (
    <>
      <header className="site-header" data-home={home || undefined} data-scrolled={scrolled || undefined} data-away={away || undefined}>
        {home ? <a className="site-name" href="#main">{name}</a> : <Link className="site-name" href="/">{name}</Link>}
        <nav aria-label="Main" ref={nav} onPointerLeave={() => setHovered(null)}>
          <span
            className={`nav-slab tone-${links.find(([id]) => id === marked)?.[2] ?? "minibakes"}`}
            data-on={(marked && slab.width > 0) || undefined}
            style={{ "--left": `${slab.left}px`, "--width": `${slab.width}px` } as CSSProperties}
            aria-hidden="true"
          />
          {links.map(([id, label]) => {
            const shared = {
              "data-id": id,
              "aria-current": current === id ? (blog ? ("page" as const) : ("true" as const)) : undefined,
              onPointerEnter: () => setHovered(id),
              children: label,
            };
            return home && id !== "blogs" ? (
              <a key={id} href={`#${id}`} onClick={() => { jumping.current = true; }} {...shared} />
            ) : (
              <Link key={id} href={id === "blogs" ? "/blogs" : `/#${id}`} {...shared} />
            );
          })}
        </nav>
      </header>
    </>
  );
}
