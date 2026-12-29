import type { CSSProperties, ReactNode } from "react";

const at = (d: number) => ({ "--d": d }) as CSSProperties;

/** Small drawings, one per answer. `pop`, `slide`, `spin` and `draw` play when the answer opens. */
const art: Record<string, ReactNode> = {
  build: (
    <>
      <rect className="pop" x="6" y="16" width="74" height="58" />
      <path className="draw" pathLength="1" d="M6 28H80" />
      <rect className="pop ruby" x="15" y="37" width="25" height="28" style={at(2)} />
      <path className="draw" pathLength="1" d="M48 41H71M48 51H64" style={at(3)} />
      <rect className="slide" x="68" y="42" width="38" height="66" style={at(4)} />
      <rect className="pop grape" x="75" y="51" width="24" height="20" style={at(6)} />
      <path className="draw" pathLength="1" d="M75 80H99M75 89H90" style={at(7)} />
    </>
  ),
  places: (
    <>
      <path className="pop" d="M8 74 42 60 76 74 112 60V98L76 112 42 98 8 112Z" />
      <path className="draw" pathLength="1" d="M42 60V98M76 74V112" style={at(2)} />
      <g className="drop" style={at(3)}>
        <path className="ruby" d="M60 84C44 64 36 54 36 40a24 24 0 0 1 48 0C84 54 76 64 60 84Z" />
        <circle cx="60" cy="39" r="8" />
      </g>
    </>
  ),
  cost: (
    <>
      <g className="swing">
        <path className="marigold" d="M12 52 52 12H104V64L64 104Z" />
        <circle cx="88" cy="28" r="6" />
        <path className="draw" pathLength="1" d="M40 52 64 76M52 40 76 64" style={at(3)} />
      </g>
      <path className="draw" pathLength="1" d="M88 28C98 18 104 10 116 8" style={at(1)} />
    </>
  ),
  time: (
    <>
      <circle className="pop" cx="60" cy="60" r="48" />
      <path className="pop orchid" d="M60 60V12A48 48 0 0 1 108 60Z" style={at(5)} />
      <path className="draw" pathLength="1" d="M60 18V24M102 60H96M60 102V96M18 60H24" style={at(2)} />
      <path className="spin" d="M60 60V28" />
      <path className="spin slow" d="M60 60H82" />
      <circle className="ink" cx="60" cy="60" r="4" />
    </>
  ),
  edit: (
    <>
      <rect className="pop" x="8" y="14" width="86" height="78" />
      <rect className="pop leaf" x="18" y="24" width="30" height="30" style={at(2)} />
      <path className="draw" pathLength="1" d="M58 30H84M58 42H76" style={at(3)} />
      <path className="draw" pathLength="1" d="M18 70C28 62 34 80 44 70S60 74 66 68" style={at(5)} />
      <g className="slide" style={at(4)}>
        <path className="marigold" d="M66 80 98 48 112 62 80 94 62 98Z" />
        <path d="M90 56 104 70" />
      </g>
    </>
  ),
  search: (
    <>
      <rect className="pop leaf" x="10" y="16" width="86" height="20" />
      <path className="draw" pathLength="1" d="M18 26H52" style={at(2)} />
      <rect className="pop" x="10" y="48" width="72" height="16" style={at(3)} />
      <rect className="pop" x="10" y="74" width="54" height="16" style={at(4)} />
      <g className="slide" style={at(5)}>
        <path d="M94 88 110 106" strokeWidth="8" />
        <circle className="marigold" cx="80" cy="74" r="20" />
      </g>
    </>
  ),
  social: (
    <>
      <rect className="pop" x="10" y="12" width="52" height="96" />
      <rect className="pop orchid" x="18" y="24" width="16" height="16" style={at(1)} />
      <rect className="pop grape" x="38" y="24" width="16" height="16" style={at(2)} />
      <rect className="pop marigold" x="18" y="44" width="16" height="16" style={at(3)} />
      <rect className="pop leaf" x="38" y="44" width="16" height="16" style={at(4)} />
      <g className="slide" style={at(5)}>
        <rect x="48" y="58" width="64" height="44" />
        <path d="M48 69H112M57 80H82M57 90H74" />
        <rect className="leaf" x="89" y="78" width="15" height="15" />
      </g>
    </>
  ),
  talk: (
    <>
      <path className="pop" d="M8 14H76V56H34L20 70V56H8Z" />
      <path className="draw" pathLength="1" d="M20 29H62M20 41H48" style={at(2)} />
      <path className="pop leaf" d="M44 66H112V104H102V116L88 104H44Z" style={at(4)} />
      <path className="draw" pathLength="1" d="M56 80H100M56 91H84" style={at(6)} />
    </>
  ),
  shop: (
    <>
      <rect className="pop" x="16" y="42" width="88" height="66" />
      <rect className="pop grape" x="26" y="58" width="34" height="28" style={at(3)} />
      <rect className="pop ruby" x="72" y="58" width="22" height="50" style={at(4)} />
      <g className="drop" style={at(1)}>
        <path d="M18 14H102L112 44H8Z" />
        <path className="marigold" d="M39 14H60V44H34ZM81 14H102L112 44H86Z" />
      </g>
    </>
  ),
  start: (
    <>
      <path className="draw" pathLength="1" d="M8 104C26 104 24 84 42 82" style={at(5)} />
      <g className="fly">
        <path d="M112 12 10 52 46 68Z" />
        <path className="ruby" d="M112 12 46 68 72 104Z" />
        <path className="ink" d="M46 68V96L58 84Z" />
      </g>
    </>
  ),
};

export const QuestionArt = ({ name }: { name: string }) => (
  <svg className="question-art" viewBox="0 0 120 120" aria-hidden="true">{art[name]}</svg>
);
