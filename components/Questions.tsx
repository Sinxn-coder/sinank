"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import type { Question } from "../lib/questions";
import { AskField } from "./AskField";
import { QuestionArt } from "./QuestionArt";

const tones = ["minibakes", "aynal", "liblet", "chatishai", "devdeck"];

/** Answers stay in the page while closed, so search engines and find-in-page can read them. */
export function Questions({ title, items, children }: { title: string; items: Question[]; children?: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);

  // The first answer waits to play until someone can see it.
  useEffect(() => {
    if (!list.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entry.target.toggleAttribute("data-seen", true);
      observer.disconnect();
    }, { rootMargin: "0px 0px -25% 0px" });
    observer.observe(list.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="questions" aria-labelledby="questions-title">
      <div className="questions-side">
        <h2 id="questions-title">{title}</h2>
        {children}
        <AskField />
      </div>
      <div className="questions-list" ref={list}>
        {items.map((q, i) => (
          <details
            key={q.ask}
            name="questions"
            open={i === 0}
            className={`tone-${tones[i % tones.length]}`}
            style={{ "--i": i } as CSSProperties}
          >
            <summary><h3>{q.ask}</h3></summary>
            <div className="answer">
              <p>
                {q.answer.split(" ").map((word, w) => (
                  <span key={w} style={{ "--w": w } as CSSProperties}>{word} </span>
                ))}
              </p>
              <QuestionArt name={q.art} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
