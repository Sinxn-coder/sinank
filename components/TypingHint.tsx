"use client";

import { useEffect, useRef } from "react";

const words = [
  "bakery", "restaurant", "gym", "clinic", "boutique", "school", "café", "hotel", "salon", "startup",
  "bookshop", "pharmacy", "studio", "farm", "business",
];

/** Types and deletes example words while on screen. Writes to its own text only, so nothing else re-renders. */
export function TypingHint({ still }: { still: boolean }) {
  const box = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current!;
    if (still || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    let word = words.length - 1;
    let length = words[word].length;
    let deleting = true;

    const step = () => {
      length += deleting ? -1 : 1;
      // The zero-width space keeps the line's height when the word is empty.
      el.textContent = "\u200b" + words[word].slice(0, length);
      let wait = deleting ? 45 : 85 + Math.random() * 60;
      if (deleting && length === 0) {
        deleting = false;
        word = (word + 1) % words.length;
        wait = 260;
      } else if (!deleting && length === words[word].length) {
        deleting = true;
        wait = 1500;
      }
      timer = setTimeout(step, wait);
    };
    const watch = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      el.toggleAttribute("data-typing", entry.isIntersecting);
      if (entry.isIntersecting) timer = setTimeout(step, 1200);
    });
    watch.observe(el.parentElement!);
    return () => {
      clearTimeout(timer);
      watch.disconnect();
      el.removeAttribute("data-typing");
      el.textContent = "business";
    };
  }, [still]);

  return <span className="contact-hint" aria-hidden="true" ref={box}>business</span>;
}
