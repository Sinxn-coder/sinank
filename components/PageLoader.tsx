"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const COVER = 320; // Must match loader-in in globals.css.
const SHOWN = 450; // Long enough to read as a moment, short enough not to be a wait.
const LIFT = 450; // Must match loader-out.
const PATIENCE = 1500; // The longest it waits for pictures.

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

/** Resolves once the pictures a visitor will see first have arrived. */
const picturesReady = () =>
  Promise.all([...document.querySelectorAll<HTMLImageElement>("main img")]
    .filter((img) => !img.complete && img.getBoundingClientRect().top < window.innerHeight)
    .map((img) => img.decode().catch(() => {})));

/** Covers the screen with the logo's slabs while moving from one page to another. */
export function PageLoader() {
  const router = useRouter();
  const path = usePathname();
  const [phase, setPhase] = useState<"in" | "out" | null>(null);
  const covered = useRef(0);

  useEffect(() => {
    let push: ReturnType<typeof setTimeout>, giveUp: ReturnType<typeof setTimeout>;
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.hasAttribute("download") || "reload" in link.dataset) return;
      const to = new URL(link.href);
      // Files, other sites and places on this page open as usual.
      if (to.origin !== location.origin || to.pathname === location.pathname || to.pathname.includes(".")) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      if (covered.current) return;
      covered.current = Date.now() + COVER;
      setPhase("in");
      push = setTimeout(() => router.push(to.pathname + to.search + to.hash), COVER);
      // Never leave anyone stuck behind the cover.
      giveUp = setTimeout(() => { covered.current = 0; setPhase(null); }, 8000);
    };
    const back = (e: PageTransitionEvent) => { if (e.persisted) { covered.current = 0; setPhase(null); } };
    document.addEventListener("click", click, true);
    window.addEventListener("pageshow", back);
    return () => {
      clearTimeout(push);
      clearTimeout(giveUp);
      document.removeEventListener("click", click, true);
      window.removeEventListener("pageshow", back);
    };
  }, [router, path]);

  // The new page is in place, so show it.
  useEffect(() => {
    if (!covered.current) return;
    let gone = false;
    const show = async () => {
      await Promise.all([wait(covered.current + SHOWN - Date.now()), Promise.race([picturesReady(), wait(PATIENCE)])]);
      if (gone) return;
      covered.current = 0;
      setPhase("out");
      await wait(LIFT);
      if (!gone) setPhase((now) => (now === "out" ? null : now));
    };
    show();
    return () => { gone = true; };
  }, [path]);

  // Holds the new page's entrance until it can be seen.
  useEffect(() => {
    const root = document.documentElement;
    if (phase === "in") root.dataset.covered = "";
    else delete root.dataset.covered;
  }, [phase]);

  return (
    <div className="loader" data-phase={phase ?? undefined} role="status">
      {phase && (
        <>
          <span className="site-mark" aria-hidden="true"><i /><i /><i /><i /><i /></span>
          <span className="loader-text">Loading</span>
        </>
      )}
    </div>
  );
}
