import type { CSSProperties, ReactNode } from "react";

export const Source = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">{children}</a>
);

type Bar = { label: string; value: number; shown?: string; before?: boolean };

/** Every bar carries its own number, so the chart also reads as a plain list. */
export const Bars = ({ title, note, bars }: { title: string; note: ReactNode; bars: Bar[] }) => (
  <figure className="bars">
    <figcaption>{title}</figcaption>
    <dl>
      {bars.map((b) => (
        <div key={b.label} data-before={b.before || undefined}>
          <dt>{b.label}</dt>
          <dd>
            <span className="bars-track" aria-hidden="true"><i style={{ "--v": b.value / 100 } as CSSProperties} /></span>
            <b>{b.shown ?? `${b.value}%`}</b>
          </dd>
        </div>
      ))}
    </dl>
    <p>{note}</p>
  </figure>
);
