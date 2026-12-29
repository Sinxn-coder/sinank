"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { steps } from "../lib/content";

/** Places a piece in percent of the drawing. `d` is when it arrives, in seconds. */
const at = (l: number, t: number, w: number, h: number, d = 0, tone?: string) =>
  ({ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%`, "--d": `${d}s`, background: tone && `var(--${tone})` }) as CSSProperties;

const Cursor = ({ className }: { className: string }) => (
  <svg className={`cursor ${className}`} viewBox="0 0 24 28"><path d="M2 2L21 15L12.5 16.5L8.5 25Z" /></svg>
);

function Talk() {
  return (
    <>
      <span className="bubble from-right" style={at(36, 2, 64, 15, 0.1, "ground")}>I need a site for my shop</span>
      <span className="typing" style={at(0, 22, 20, 13, 0.8, "marigold")}><b /><b /><b /></span>
      <span className="bubble from-left" style={at(0, 22, 63, 15, 1.7, "marigold")}>Sure. What should it do?</span>
      <span className="bubble from-right" style={at(52, 42, 48, 15, 2.5, "ground")}>Take orders</span>
      <span className="sheet pop" style={at(4, 63, 62, 36, 3.3, "ground")}>
        <b>Your plan</b>
        {[62, 78, 50].map((w, i) => (
          <i key={w} style={{ "--d": `${3.7 + i * 0.25}s` } as CSSProperties}><em className="pop" /><u className="draw" style={{ width: `${w}%` }} /></i>
        ))}
      </span>
      <span className="tag stamp" style={at(58, 74, 28, 15, 4.6, "ruby")}>Price</span>
    </>
  );
}

function Design() {
  const cards = ["ruby", "leaf", "marigold"];
  return (
    <>
      <span className="sheet pop" style={at(2, 3, 74, 94, 0, "ground")} />
      <span className="dashed pop" style={at(8, 11, 30, 9, 0.3)} />
      <span className="dashed pop" style={at(8, 25, 24, 6, 0.4)} />
      <span className="dashed pop" style={at(43, 11, 27, 34, 0.5)} />
      {cards.map((c, i) => <span key={c} className="dashed pop" style={at(8 + i * 21.5, 55, 19, 32, 0.6 + i * 0.1)} />)}
      {["ruby", "leaf", "marigold", "orchid", "ink"].map((c, i) => (
        <span key={c} className="block pop" style={at(84, 6 + i * 18, 14, 14, 0.9 + i * 0.08, c)} />
      ))}
      <span className="block rise" style={at(43, 11, 27, 34, 2.35, "orchid")} />
      {cards.map((c, i) => <span key={c} className="block rise" style={at(8 + i * 21.5, 55, 19, 32, 2.8 + i * 0.14, c)} />)}
      <span className="block draw" style={at(8, 11, 30, 9, 3.4, "ink")} />
      <span className="block draw" style={at(8, 25, 24, 6, 3.55, "ink")} />
      <Cursor className="cursor-design" />
    </>
  );
}

function Build() {
  const code: [number, number, string][] = [[4, 24, "orchid"], [8, 34, "ground"], [8, 26, "marigold"], [12, 30, "leaf"], [12, 22, "ruby"], [8, 36, "ground"], [4, 18, "grape"]];
  return (
    <>
      <span className="sheet pop" style={at(0, 2, 62, 74, 0, "ink")}><s /><s /><s /></span>
      {code.map(([l, w, tone], i) => <span key={i} className="code type" style={at(l, 15 + i * 7.6, w, 3.2, 0.5 + i * 0.36, tone)} />)}
      <span className="sheet pop" style={at(46, 21, 54, 68, 0.3, "ground")} />
      <span className="block pop" style={at(51, 28, 20, 7, 0.85, "ink")} />
      <span className="block pop" style={at(75, 28, 20, 22, 1.2, "orchid")} />
      <span className="block pop" style={at(51, 40, 14, 9, 1.55, "ink")} />
      {["ruby", "grape", "leaf"].map((c, i) => <span key={c} className="block pop" style={at(51 + i * 15.5, 58, 13, 23, 1.95 + i * 0.36, c)} />)}
      <span className="tag stamp" style={at(6, 82, 48, 15, 3.4, "leaf")}>Try it: your link</span>
    </>
  );
}

function Launch() {
  const confetti = [[12, -34, "ruby"], [-22, -30, "marigold"], [30, -22, "grape"], [-34, -14, "orchid"], [2, -42, "ground"], [38, -36, "ruby"], [-12, -44, "grape"], [22, -48, "marigold"], [-40, -34, "ground"], [46, -12, "orchid"]] as const;
  return (
    <>
      <span className="sheet pop" style={at(2, 8, 96, 74, 0, "ground")} />
      <span className="bar pop" style={at(2, 8, 96, 11, 0)}><s /><s /><s /><b className="type" style={{ "--d": "0.4s" } as CSSProperties}>yourbusiness</b></span>
      <span className="block pop" style={at(8, 27, 36, 8, 0.2, "ink")} />
      <span className="block pop" style={at(8, 39, 26, 5, 0.25, "ink")} />
      <span className="block pop" style={at(55, 26, 37, 24, 0.3, "orchid")} />
      {["ruby", "grape", "marigold"].map((c, i) => <span key={c} className="block pop" style={at(8 + i * 29, 56, 26, 19, 0.35 + i * 0.07, c)} />)}
      <span className="switch pop" style={at(38, 87, 24, 13, 0.8)}><i /><em /></span>
      <Cursor className="cursor-launch" />
      {confetti.map(([x, y, tone], i) => (
        <span key={i} className="confetti" style={{ "--x": `${x}cqw`, "--y": `${y}cqw`, "--r": `${i * 97}deg`, background: `var(--${tone})` } as CSSProperties} />
      ))}
      <span className="tag stamp" style={at(76, 0, 24, 15, 2.2, "ink")}>Live</span>
    </>
  );
}

const scenes = [["orchid", Talk], ["grape", Design], ["marigold", Build], ["leaf", Launch]] as const;

/** Each step plays a short scene. The next one rises over it as its text is reached. */
export function Process() {
  // -1 until the picture is on screen, so the first scene isn't missed.
  const [stage, setStage] = useState(-1);
  const list = useRef<HTMLOListElement>(null);
  const picture = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The step crossing the reading line is the current one. On phones the picture covers the top.
    const watch = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setStage(Number((e.target as HTMLElement).dataset.step))),
      { rootMargin: window.innerWidth > 760 ? "-50% 0px -50% 0px" : "-68% 0px -32% 0px" },
    );
    Array.from(list.current!.children).forEach((step) => watch.observe(step));
    const arrive = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setStage((s) => Math.max(s, 0));
    }, { threshold: 0.55 });
    arrive.observe(picture.current!);
    return () => {
      watch.disconnect();
      arrive.disconnect();
    };
  }, []);

  return (
    <section id="process" className="process" aria-labelledby="process-title">
      <div className="process-text">
        <h2 id="process-title">How it works</h2>
        <ol ref={list}>
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-step={i}
              data-on={stage === i || undefined}
              data-done={i < stage || undefined}
              style={{ "--tone": `var(--${scenes[i][0]})` } as CSSProperties}
            >
              <h3><span className="step-number">{i + 1}</span> <span className="step-title">{s.title}</span></h3>
              <p>
                {s.text.split(" ").map((word, n) => (
                  <span key={n} style={{ "--w": n } as CSSProperties}>{word} </span>
                ))}
              </p>
              <p className="step-get">You get {s.get}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="process-stage" data-stage={stage} ref={picture} aria-hidden="true">
        {scenes.map(([tone, Scene], i) => (
          <div key={tone} className="scene" data-on={i <= stage || undefined} data-now={i === stage || undefined} style={{ background: `var(--${tone})` }}>
            <div className="scene-box"><Scene /></div>
          </div>
        ))}
      </div>
    </section>
  );
}
