import type { ReactNode } from "react";

/** Cover drawings. Blocks with `rise` grow and `drop` land when the cover comes into view. */
const art: Record<string, ReactNode> = {
  // What AI can do climbs; the dashed line is what it earns.
  growth: (
    <>
      <rect className="rise" x="30" y="236" width="104" height="134" fill="var(--ruby)" />
      <rect className="rise" x="112" y="188" width="104" height="182" fill="var(--marigold)" />
      <rect className="rise" x="194" y="138" width="104" height="232" fill="var(--leaf)" />
      <rect className="rise" x="276" y="84" width="104" height="286" fill="var(--grape)" />
      <rect className="rise" x="358" y="30" width="104" height="340" fill="var(--orchid)" />
      <path className="trace" d="M14 292H486" />
      <circle className="drop" cx="486" cy="292" r="9" />
    </>
  ),
  // A search, and the nearby place it finds.
  local: (
    <>
      <rect className="rise" x="24" y="196" width="196" height="174" fill="var(--grape)" />
      <rect className="rise" x="176" y="150" width="164" height="220" fill="var(--marigold)" />
      <rect className="rise" x="296" y="222" width="180" height="148" fill="var(--leaf)" />
      <g className="drop">
        <path className="pin" d="M258 268C212 212 188 180 188 144a70 70 0 0 1 140 0C328 180 304 212 258 268Z" />
        <circle className="hole" cx="258" cy="142" r="25" />
      </g>
      <g className="bar">
        <rect x="58" y="24" width="384" height="56" />
        <path d="M84 52H252" />
        <circle cx="404" cy="48" r="11" />
        <path d="M412 57 421 66" />
      </g>
    </>
  ),
};

export const PostArt = ({ name }: { name: string }) => (
  <svg className="post-art" viewBox="0 0 500 380" aria-hidden="true">{art[name]}</svg>
);
