import type { ReactNode } from "react";
import { Tool3D } from "./Tool3D";

const scenes = {
  "404": { tool: "magnifier", tones: ["minibakes", "aynal", "liblet"] },
  "500": { tool: "spanner", tones: ["chatishai", "devdeck", "vaaniqa"] },
} as const;

/** The shared layout of the error pages: a message above three slabs that spell the number. */
export function ErrorScene({ code, title, text, children }: { code: keyof typeof scenes; title: string; text: string; children: ReactNode }) {
  const { tool, tones } = scenes[code];
  return (
    <main id="main" className="lost">
      <div className="lost-copy">
        <h1>{title}</h1>
        <div>
          <p>{text}</p>
          <div className="lost-links">{children}</div>
        </div>
      </div>
      {/* The heading already says it, so the big number is only a picture. */}
      <div className="lost-stage" data-code={code} aria-hidden="true">
        <span className={`tone-${tones[0]}`}>{code[0]}</span>
        <div className="lost-peek"><Tool3D name={tool} /></div>
        <span className={`tone-${tones[1]}`}>{code[1]}</span>
        <span className={`tone-${tones[2]}`}>{code[2]}</span>
      </div>
    </main>
  );
}
