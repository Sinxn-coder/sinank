import type { CSSProperties, ReactNode } from "react";

/* Small drawings of each service. Parts animate in by class: rise, drop, wipe, draw, pop, fade.
   `d` is the part's place in the sequence. */
const at = (d: number) => ({ "--d": d }) as CSSProperties;

const art: Record<string, ReactNode> = {
  // A site from address to action: type the URL, load, scroll, click, confirm.
  web: (
    <>
      <clipPath id="web-page">
        <rect x="30" y="26" width="180" height="106" />
      </clipPath>
      <path className="fill-ground" d="M30 8H210V132H30Z" />
      <g clipPath="url(#web-page)">
        {/* Drawn where it ends up; the scroll animation starts it 64 units lower. */}
        <g className="web-scroll">
          <rect className="wipe swatch-1" style={at(11)} x="30" y="-38" width="180" height="84" />
          <rect className="rise swatch-2" style={at(13)} x="134" y="-26" width="62" height="64" />
          <path className="draw" style={at(13)} pathLength="1" d="M44 -20H116" />
          <path className="draw" style={at(14)} pathLength="1" d="M44 -10H98" />
          <rect className="pop ink" style={at(16)} x="44" y="2" width="38" height="14" />
          {["swatch-3", "swatch-2", "swatch-4"].map((fill, n) => (
            <g key={fill} className="rise" style={at(24 + n * 1.4)}>
              <rect className={fill} x={42 + n * 54} y="56" width="48" height="24" />
              <path d={`M${42 + n * 54} 88h40M${42 + n * 54} 95h26`} />
            </g>
          ))}
          <g className="web-press">
            <rect className="pop ink" style={at(29)} x="42" y="105" width="52" height="17" />
          </g>
        </g>
        <g className="web-toast">
          <rect className="swatch-3" x="126" y="103" width="72" height="21" />
          <path d="M134 114L138.5 118.5L146 109M154 114H188" />
        </g>
        <path className="web-load swatch-4" d="M30 26H210V30H30Z" />
      </g>
      <rect className="draw" style={at(0)} pathLength="1" x="30" y="8" width="180" height="124" />
      <path className="draw" style={at(2)} pathLength="1" d="M30 26H210" />
      <circle className="pop swatch-1" style={at(2)} cx="40" cy="17" r="3" />
      <circle className="pop swatch-2" style={at(3)} cx="50" cy="17" r="3" />
      <circle className="pop swatch-3" style={at(4)} cx="60" cy="17" r="3" />
      <path className="web-url" d="M76 17H162" />
      <path className="cursor web-cursor" d="M82 115L88.5 134L92 126L100 122.5Z" />
    </>
  ),
  // One app, two devices: add an item on the phone and it syncs to the laptop.
  apps: (
    <>
      <path className="fill-ground" d="M20 16H160V104H20Z" />
      <rect className="wipe swatch-3" style={at(4)} x="20" y="16" width="24" height="88" />
      <path className="draw light" style={at(7)} pathLength="1" d="M27 28H37M27 38H37M27 48H37" />
      <g className="app-shift-wide">
        <g className="rise" style={at(6)}>
          <rect className="swatch-4" x="52" y="50" width="98" height="18" />
          <path d="M60 59H104" />
        </g>
        <g className="rise" style={at(7.5)}>
          <rect className="swatch-2" x="52" y="74" width="98" height="18" />
          <path d="M60 83H92" />
        </g>
      </g>
      <g className="app-new app-new-wide">
        <rect className="swatch-1" x="52" y="26" width="98" height="18" />
        <path d="M60 35H112" />
      </g>
      <path className="draw app-tick" pathLength="1" d="M133 35L137 39L144 30.5" />
      <rect className="draw" style={at(0)} pathLength="1" x="20" y="16" width="140" height="88" />
      <path className="draw" style={at(2)} pathLength="1" d="M8 113H172" />

      <path className="draw thin app-sync" pathLength="1" d="M188 27C188 -2 101 -4 101 6" />
      <path className="pop ink app-arrive" d="M96 5.5H106L101 13Z" />

      <g className="rise" style={at(9)}>
        <path className="fill-ground" d="M160 32H216V134H160Z" />
        <rect className="swatch-3" x="160" y="32" width="56" height="18" />
        <path className="light" d="M168 41H188" />
        <g className="app-shift">
          <rect className="swatch-4" x="167" y="73" width="42" height="12" />
          <path d="M173 79H190" />
          <rect className="swatch-2" x="167" y="89" width="42" height="12" />
          <path d="M173 95H186" />
        </g>
        <g className="app-new">
          <rect className="swatch-1" x="167" y="57" width="42" height="12" />
          <path d="M173 63H192" />
        </g>
        <path className="draw app-tick" pathLength="1" d="M198 63L201 66L206 59.5" />
        <circle className="app-ring" cx="188" cy="118" r="9" />
        <g className="app-press">
          <circle className="ink" cx="188" cy="118" r="9" />
          <path className="light" d="M188 113.5V122.5M183.5 118H192.5" />
        </g>
        <rect x="160" y="32" width="56" height="102" />
      </g>
    </>
  ),
  // A dashboard: figures load, the cursor switches view, and everything updates together.
  software: (
    <>
      <clipPath id="dash-figure">
        <rect x="54" y="16" width="62" height="30" />
      </clipPath>
      <path className="fill-ground" d="M24 8H216V132H24Z" />
      <rect className="wipe swatch-4" style={at(3)} x="24" y="8" width="22" height="124" />
      <rect className="ink dash-tab" x="24" y="33" width="22" height="16" />
      {[20, 37, 54].map((y, n) => (
        <rect key={y} className="pop dash-icon" style={at(5 + n)} x="31" y={y} width="8" height="8" />
      ))}

      <rect className="wipe swatch-1" style={at(6)} x="54" y="16" width="62" height="30" />
      <g clipPath="url(#dash-figure)">
        {/* Each column rolls down past its digits, pausing on the third before the update. */}
        {["93826", "05174", "48305"].map((digits, n) => (
          <g key={digits} className="dash-digit" style={at(n)}>
            {[...digits].map((digit, k) => (
              <text key={k} x={72 + n * 13} y={38 - k * 24}>
                {digit}
              </text>
            ))}
          </g>
        ))}
      </g>
      <path className="fade dash-track" style={at(7)} d="M140 20a11 11 0 1 1 0 22a11 11 0 1 1 0-22" />
      <path className="dash-ring" pathLength="1" d="M140 20a11 11 0 1 1 0 22a11 11 0 1 1 0-22" />
      <rect className="wipe swatch-3" style={at(8)} x="164" y="16" width="44" height="30" />
      <path className="draw" style={at(10)} pathLength="1" d="M171 37L181 29L189 33L201 23" />

      {[
        [20, 1.5],
        [28, 1.4],
        [34, 0.5],
        [42, 0.85],
        [50, 0.45],
        [60, 0.5],
      ].map(([height, before], n) => (
        <rect
          key={n}
          className={`dash-bar ${n === 5 ? "swatch-3" : n % 2 ? "swatch-1" : "swatch-2"}`}
          style={{ "--d": n, "--before": before } as CSSProperties}
          x={56 + n * 26}
          y={122 - height}
          width="18"
          height={height}
        />
      ))}
      <path className="draw" style={at(4)} pathLength="1" d="M54 122H208" />
      <path className="draw dash-trend" pathLength="1" d="M65 93L91 85L117 79L143 71L169 63L195 53" />
      <circle className="pop ink dash-peak" cx="195" cy="53" r="4" />
      <rect className="draw" style={at(0)} pathLength="1" x="24" y="8" width="192" height="124" />
      <path className="cursor dash-cursor" d="M37 43L43.5 62L47 54L55 50.5Z" />
    </>
  ),
  // A shop from shelf to sale: pick two products, watch them land in the bag, pay.
  store: (
    <>
      <path className="fill-ground" d="M22 18H138V132H22Z" />
      <rect className="draw" style={at(0)} pathLength="1" x="22" y="18" width="116" height="114" />
      {[
        ["swatch-1", 32, 42, "M46 54H60V69H46ZM60 57.5H65.5V64.5H60"],
        ["swatch-2", 84, 42, "M100.5 50H111.5L116 61H96ZM106 61V73M99.5 73H112.5"],
        ["swatch-3", 32, 87, "M50 95H58M51 95V101C44 105 45 117 49 119H59C63 117 64 105 57 101V95"],
        ["swatch-4", 84, 87, "M95 103H117V119H95ZM106 103V119M106 103C97 92 94 101 106 103C118 101 115 92 106 103"],
      ].map(([fill, x, y, icon], n) => (
        <g key={fill} className="rise" style={at(5 + n)}>
          <rect className={fill as string} x={x} y={y} width="44" height="40" />
          <path d={icon as string} />
        </g>
      ))}
      {Array.from({ length: 8 }, (_, n) => (
        <path
          key={n}
          className={`drop shop-awning ${n % 2 ? "awning-light" : "swatch-5"}`}
          style={at(1 + n * 0.5)}
          d={`M${16 + n * 16} 8H${32 + n * 16}V24a8 8 0 0 1-16 0Z`}
        />
      ))}

      <g className="shop-item shop-item-1">
        <rect className="swatch-1" x="165" y="26" width="23" height="28" />
      </g>
      <g className="shop-item shop-item-2">
        <rect className="swatch-2" x="188" y="20" width="23" height="34" />
      </g>
      <g className="shop-bag">
        <path className="fill-ground" d="M160 46H216L221 98H155Z" />
        <path className="draw" style={at(6)} pathLength="1" d="M160 46H216L221 98H155Z" />
        <path className="draw" style={at(8)} pathLength="1" d="M175 60C175 83 201 83 201 60" />
      </g>
      <g className="shop-badge">
        <circle className="ink" cx="219" cy="46" r="10" />
        <text className="shop-one" x="219" y="51">1</text>
        <text className="shop-two" x="219" y="51">2</text>
      </g>

      <g className="shop-press">
        <rect className="pop ink" style={at(9)} x="155" y="108" width="66" height="20" />
        <text className="fade shop-pay" style={at(11)} x="188" y="122">Pay</text>
        <rect className="wipe swatch-3 shop-paid" x="155" y="108" width="66" height="20" />
        <path className="draw shop-tick" pathLength="1" d="M180 118L186 124L197 112" />
      </g>
      {[
        [-46, -34, 1], [-30, -62, 2], [-12, -46, 4], [4, -74, 3], [18, -50, 1], [34, -66, 5], [44, -30, 2], [-58, -8, 4],
      ].map(([dx, dy, fill], n) => (
        <rect
          key={n}
          className={`shop-confetti swatch-${fill}`}
          style={{ "--dx": `${dx}px`, "--dy": `${dy}px`, "--d": n } as CSSProperties}
          x="185"
          y="108"
          width="6"
          height="6"
        />
      ))}
      <path className="cursor shop-cursor" d="M207 117L213.5 136L217 128L225 124.5Z" />
    </>
  ),
  // A short design session: sketch the screen, shape the artwork, then place and size a button.
  design: (
    <>
      <path className="fill-ground" d="M66 8H184V132H66ZM28 16H56V110H28Z" />
      <rect className="draw" style={at(0)} pathLength="1" x="66" y="8" width="118" height="124" />
      <rect className="wipe tone-b" style={at(3)} x="76" y="18" width="98" height="54" />
      <path className="fade tone" style={at(13)} d="M76 64C98 8 134 86 174 28V72H76Z" />
      <path className="draw" style={at(5)} pathLength="1" d="M76 64C98 8 134 86 174 28" />
      <path className="draw thin" style={at(8)} pathLength="1" d="M76 64L92 26M174 28L150 62" />
      <rect className="pop ink" style={at(5)} x="72" y="60" width="8" height="8" />
      <rect className="pop ink" style={at(11)} x="170" y="24" width="8" height="8" />
      <circle className="pop lined" style={at(9)} cx="92" cy="26" r="4" />
      <circle className="pop lined" style={at(11)} cx="150" cy="62" r="4" />
      <path className="draw" style={at(10)} pathLength="1" d="M76 83H146" />
      <path className="draw" style={at(11)} pathLength="1" d="M76 92H122" />

      <rect className="pop swatch-1" style={at(4)} x="34" y="22" width="16" height="16" />
      <rect className="pop swatch-2" style={at(5)} x="34" y="44" width="16" height="16" />
      <rect className="pop swatch-3" style={at(6)} x="34" y="66" width="16" height="16" />
      <rect className="pop swatch-4" style={at(7)} x="34" y="88" width="16" height="16" />

      <path className="ds-guide" d="M76 2V138" />
      <g className="ds-drag">
        <rect className="ds-size swatch-3" x="76" y="102" width="66" height="20" />
        <rect className="ds-size ds-outline" x="76" y="102" width="66" height="20" />
        <path className="ds-handle" d="M73.5 99.5h5v5h-5zM73.5 119.5h5v5h-5z" />
        <g className="ds-pull">
          <path className="ds-handle" d="M139.5 99.5h5v5h-5zM139.5 119.5h5v5h-5z" />
          <path className="cursor" d="M143 122L149.5 141L153 133L161 129.5Z" />
        </g>
      </g>
    </>
  ),
  // One request in a chat, three jobs done: ask, think, reply, run each task, report back.
  ai: (
    <>
      <path className="fill-ground" d="M12 8H130V132H12Z" />
      <rect className="wipe swatch-4" style={at(3)} x="12" y="8" width="118" height="18" />
      <path className="ink ai-spark" d="M24 10.5L25.8 15.2L30.5 17L25.8 18.8L24 23.5L22.2 18.8L17.5 17L22.2 15.2Z" />
      <path className="draw light" style={at(6)} pathLength="1" d="M38 17H70" />
      <rect className="draw" style={at(0)} pathLength="1" x="12" y="8" width="118" height="124" />

      <path className="pop swatch-5 ai-ask" d="M56 34H121V62L113 56H56Z" />
      <path className="draw ai-ask-line" pathLength="1" d="M64 41.5H112M64 49H96" />

      <path className="pop swatch-4 ai-reply" d="M21 66H94V88H29L21 94Z" />
      {[0, 1, 2].map((n) => (
        <circle key={n} className="ink ai-dot" style={at(n)} cx={47 + n * 11} cy="77" r="3" />
      ))}
      <path className="draw ai-reply-line" pathLength="1" d="M29 73.5H85M29 81H66" />

      <path className="pop swatch-3 ai-done" d="M21 100H76V120H29L21 126Z" />
      <path className="draw ai-done-tick" pathLength="1" d="M29 110L33.5 114.5L41 105.5M48 110H68" />

      {[
        ["swatch-1", 10, "M166 20H182V32H166ZM166 20L174 27L182 20"],
        ["swatch-2", 54, "M166 64H182V77H166ZM166 68.5H182M170 61V64M178 61V64"],
        ["swatch-3", 98, "M167 106H177L181 110V122H167ZM171 113H177M171 117.5H177"],
      ].map(([fill, y, icon], n) => (
        <g key={fill} style={at(n)}>
          <path className="draw thin ai-wire" style={at(n)} pathLength="1" d={`M130 70H144V${Number(y) + 16}H158`} />
          <g className="rise" style={at(8 + n)}>
            <rect className="fill-ground" x="158" y={y} width="70" height="32" />
            <rect className={`wipe ${fill} ai-run`} style={at(n)} x="158" y={y} width="70" height="32" />
            <rect x="158" y={y} width="70" height="32" />
            <path className="thin" d={icon as string} />
          </g>
          <path className="draw ai-tick" style={at(n)} pathLength="1" d={`M202 ${Number(y) + 16}L208 ${Number(y) + 22}L219 ${Number(y) + 10}`} />
        </g>
      ))}
    </>
  ),
};

export function ServiceArt({ name }: { name: string }) {
  return (
    <svg className="service-art" viewBox="0 0 240 140" aria-hidden="true">
      {art[name]}
    </svg>
  );
}
