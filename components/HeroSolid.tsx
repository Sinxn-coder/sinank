"use client";

import { useEffect, useRef } from "react";

const PERSPECTIVE = 1500;
const ORIGIN_Y = 0.42;
const MAX_PIXELS = 1.3e6;

// Per slab, in page order: depth layer (0 is nearest), resting turn in degrees, sway phase.
const POSE = [
  { layer: 0, turn: 24, phase: 0 },
  { layer: 1, turn: -17, phase: 1.7 },
  { layer: 2, turn: 13, phase: 3.1 },
  { layer: 1, turn: -20, phase: 4.4 },
  { layer: 0, turn: -27, phase: 5.6 },
];
const NEAREST_FIRST = [0, 4, 1, 3, 2];

const VERTEX = `attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

// Follows one ray per pixel through five rounded glass blocks, nearest first. Light is
// absorbed by the distance travelled inside each block, so overlaps deepen like the flat slabs.
const FRAGMENT = `
precision highp float;
uniform vec2 uRes, uView, uShift;
uniform float uCam, uThick, uRound, uSolid;
uniform vec2 uLight;
uniform vec3 uAt[5], uTone[5];
uniform vec2 uHalf[5];
uniform mat3 uTurn[5];

float hit(vec3 ro, vec3 rd, vec3 size, float rad) {
  vec3 m = 1.0 / rd, n = m * ro, k = abs(m) * (size + rad);
  vec3 t1 = -n - k, t2 = -n + k;
  float tN = max(max(t1.x, t1.y), t1.z), tF = min(min(t2.x, t2.y), t2.z);
  if (tN > tF || tF < 0.0) return -1.0;
  vec3 pos = ro + tN * rd, s = sign(pos);
  ro *= s; rd *= s; pos = pos * s - size;
  pos = max(pos.xyz, pos.yzx);
  if (min(min(pos.x, pos.y), pos.z) < 0.0) return tN;
  vec3 oc = ro - size, dd = rd * rd, oo = oc * oc, od = oc * rd;
  float r2 = rad * rad, t = 1e9, a, b, c, h;
  b = od.x + od.y + od.z; c = oo.x + oo.y + oo.z - r2; h = b * b - c;
  if (h > 0.0) t = -b - sqrt(h);
  a = dd.y + dd.z; b = od.y + od.z; c = oo.y + oo.z - r2; h = b * b - a * c;
  if (h > 0.0) { h = (-b - sqrt(h)) / a; if (h > 0.0 && h < t && abs(ro.x + rd.x * h) < size.x) t = h; }
  a = dd.z + dd.x; b = od.z + od.x; c = oo.z + oo.x - r2; h = b * b - a * c;
  if (h > 0.0) { h = (-b - sqrt(h)) / a; if (h > 0.0 && h < t && abs(ro.y + rd.y * h) < size.y) t = h; }
  a = dd.x + dd.y; b = od.x + od.y; c = oo.x + oo.y - r2; h = b * b - a * c;
  if (h > 0.0) { h = (-b - sqrt(h)) / a; if (h > 0.0 && h < t && abs(ro.z + rd.z * h) < size.z) t = h; }
  return t > 1e8 ? -1.0 : t;
}

vec3 normalAt(vec3 p, vec3 size) { return sign(p) * normalize(max(abs(p) - size, 1e-5)); }

// A tall window with one glazing bar, reflected in the glass.
float window(vec3 r) {
  vec2 p = r.xy / max(abs(r.z), 0.2) - uLight;
  float u = p.x + p.y * 0.45;
  return smoothstep(0.1, 0.075, abs(u)) + 0.7 * smoothstep(0.03, 0.015, abs(u - 0.15));
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uRes * uView + uShift;
  vec3 ro = vec3(0.0, 0.0, uCam), rd = normalize(vec3(px, -uCam) + 1e-5);
  vec3 through = vec3(1.0), added = vec3(0.0);

  for (int i = 0; i < 5; i++) {
    vec3 size = vec3(uHalf[i], uThick) - uRound;
    vec3 o = uTurn[i] * (ro - uAt[i]) + vec3(0.0, 0.0, uThick);
    vec3 d = uTurn[i] * rd;
    float tIn = hit(o, d, size, uRound);
    if (tIn < 0.0) continue;

    vec3 a = o + d * tIn, n = normalAt(a, size);
    vec3 inside = normalize(mix(d, refract(d, n, 0.74), uSolid));
    float back = 8.0;
    float tBack = hit(a + inside * back, -inside, size, uRound);
    float path = tBack < 0.0 ? 0.0 : max(back - tBack, 0.0);
    vec3 b = a + inside * path, nb = normalAt(b, size);

    vec3 glass = pow(max(uTone[i], 0.03), vec3(min(path / (2.0 * uThick), 2.2)));
    float facing = clamp(dot(n, -d), 0.0, 1.0);
    float fresnel = pow(1.0 - facing, 4.0);
    float cut = 1.0 - smoothstep(0.2, 0.9, abs(nb.z));
    float bevel = 1.0 - smoothstep(0.6, 0.99, abs(n.z));
    vec3 pale = mix(uTone[i], vec3(1.0), 0.55);

    // Light pools in the cut edges and runs down from the top of the block.
    float top = exp(-(a.y + uHalf[i].y) * 5.0);
    glass = mix(glass, pale, uSolid * (0.2 * cut + 0.12 * top + 0.35 * bevel));
    // A second, softer reflection comes back off the far face.
    float shine = 0.24 * window(reflect(d, n)) + 0.08 * window(reflect(d, n) + vec3(0.1, 0.05, 0.0));
    shine = min(shine + 0.5 * fresnel, 0.85) * uSolid;

    added += through * vec3(shine);
    through *= glass * (1.0 - shine);
    ro += rd * tIn;
    // Bevels bend whatever stands behind them.
    vec3 bent = d - uSolid * 0.16 * vec3(n.xy, 0.0) * (1.0 - abs(n.z));
    rd = normalize(bent * uTurn[i]);
  }
  gl_FragColor = vec4(added + through * vec3(0.9608, 0.9529, 0.9725), 1.0);
}`;

const rgb = (css: string) => (css.match(/[\d.]+/g) ?? []).slice(0, 3).map((v) => Number(v) / 255);

/** Turns the flat hero slabs into solid glass. Calls onFail when the device can't keep up. */
export function HeroSolid({ onFail }: { onFail: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const view = canvas.current!;
    const nav = view.parentElement!.querySelector<HTMLElement>(".hero-slabs")!;
    const slabs = [...nav.querySelectorAll<HTMLElement>(".hero-slab")];
    const gl = view.getContext("webgl", { alpha: false, antialias: false, depth: false, failIfMajorPerformanceCaveat: true });
    if (!gl) return onFail();

    const background = gl.getExtension("KHR_parallel_shader_compile");
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, "p");
    gl.linkProgram(program);

    // Asking for the result too early would freeze the page, so wait until it's ready.
    let waiting = 0, stop: (() => void) | void;
    const ready = () => {
      if (background && !gl.getProgramParameter(program, background.COMPLETION_STATUS_KHR)) waiting = window.setTimeout(ready, 50);
      else stop = start();
    };
    waiting = window.setTimeout(ready);
    return () => {
      clearTimeout(waiting);
      stop?.();
      gl.deleteProgram(program);
    };

    function start() {
      if (!gl) return;
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return onFail();
      gl.useProgram(program);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const u = (name: string) => gl.getUniformLocation(program, name);
      const at = { res: u("uRes"), solid: u("uSolid"), light: u("uLight"), at: u("uAt"), turn: u("uTurn"), thick: u("uThick") };

      const tones = slabs.map((s) => rgb(getComputedStyle(s).backgroundColor));
      gl.uniform3fv(u("uTone"), NEAREST_FIRST.flatMap((i) => tones[i]));

      let width = 1, height = 1, thick = 1, scale = Math.min(Math.max(window.devicePixelRatio, 1.5), 2);
      let boxes: { x: number; y: number; w: number; h: number }[] = [];
      const measure = () => {
        width = nav.clientWidth;
        height = nav.clientHeight;
        boxes = slabs.map((s) => ({ x: s.offsetLeft, y: s.offsetTop, w: s.offsetWidth, h: s.offsetHeight }));
        thick = Math.min(boxes[0].w * 0.24, 54);
        scale = Math.min(scale, Math.sqrt(MAX_PIXELS / (view.clientWidth * view.clientHeight)));
        view.width = Math.round(view.clientWidth * scale);
        view.height = Math.round(view.clientHeight * scale);
        gl.viewport(0, 0, view.width, view.height);
        gl.uniform2f(at.res, view.width, view.height);
        gl.uniform2f(u("uView"), view.clientWidth / height, view.clientHeight / height);
        gl.uniform2f(u("uShift"), (view.offsetLeft - width / 2) / height, -ORIGIN_Y);
        gl.uniform1f(u("uCam"), PERSPECTIVE / height);
        gl.uniform1f(at.thick, thick / height);
        gl.uniform1f(u("uRound"), (thick * 0.26) / height);
        gl.uniform2fv(u("uHalf"), NEAREST_FIRST.flatMap((i) => [boxes[i].w / 2 / height, boxes[i].h / 2 / height]));
      };
      measure();

      const aim = { x: 0, y: 0 }, look = { x: 0, y: 0 };
      const lift = slabs.map(() => 0);
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        aim.x = (e.clientX / window.innerWidth - 0.5) * 2;
        aim.y = (e.clientY / window.innerHeight - 0.5) * 2;
      };

      let frame = 0, last = 0, clock = 0, slow = 0, counted = 0;
      const draw = (now: number) => {
        frame = requestAnimationFrame(draw);
        const gap = last ? now - last : 16;
        last = now;
        const dt = Math.min(gap, 50) / 1000;
        clock += dt;

        // Too slow: draw fewer pixels, and if that isn't enough go back to the flat slabs.
        if (clock > 0.3) { slow += Math.min(gap, 250); counted++; }
        if (counted === 45 || slow > 45 * 24) {
          const average = slow / counted;
          slow = counted = 0;
          if (average > 24) {
            if (scale <= 0.8 || average > 90) return onFail();
            scale *= 0.7;
            measure();
          }
        }

        const ease = 1 - Math.exp(-dt * 5);
        look.x += (aim.x - look.x) * ease;
        look.y += (aim.y - look.y) * ease;
        const grow = 1 - Math.pow(1 - Math.min(clock / 1.6, 1), 3);

        const places: number[][] = [], turns: number[][] = [];
        slabs.forEach((slab, i) => {
          const pose = POSE[i], box = boxes[i];
          lift[i] += ((slab.dataset.hot ? 1 : 0) - lift[i]) * ease * 1.3;
          const sway = Math.sin(clock * 0.55 + pose.phase) * 3;
          const ry = grow * (pose.turn * (1 - lift[i] * 0.7) + sway + look.x * 13);
          const rx = grow * (Math.cos(clock * 0.45 + pose.phase) * 0.8 - look.y * 3);
          const y = -lift[i] * box.h * 0.07;
          const z = -grow * pose.layer * thick * 2.5;
          slab.style.transform = `translate3d(0, ${y}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg)`;

          const a = (rx * Math.PI) / 180, b = (ry * Math.PI) / 180;
          const [ca, sa, cb, sb] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b)];
          // Page to slab, stored by column.
          turns[i] = [cb, 0, sb, sa * sb, ca, -sa * cb, -ca * sb, sa, ca * cb];
          places[i] = [(box.x + box.w / 2 - width / 2) / height, (box.y + box.h / 2 + y) / height - ORIGIN_Y, z / height];
        });
        gl.uniform3fv(at.at, NEAREST_FIRST.flatMap((i) => places[i]));
        gl.uniformMatrix3fv(at.turn, false, NEAREST_FIRST.flatMap((i) => turns[i]));
        gl.uniform2f(at.light, look.x * 0.25 - 0.12 + Math.sin(clock * 0.3) * 0.08, look.y * 0.15 - 0.1);
        gl.uniform1f(at.solid, grow);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (!nav.dataset.solid) nav.dataset.solid = view.dataset.on = "true";
      };

      const lost = (e: Event) => { e.preventDefault(); onFail(); };
      const resized = new ResizeObserver(measure);
      resized.observe(nav);
      // Only runs while the hero is on screen.
      const watching = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        last = 0;
        if (entry.isIntersecting) frame = requestAnimationFrame(draw);
      });
      watching.observe(nav);
      window.addEventListener("pointermove", move, { passive: true });
      view.addEventListener("webglcontextlost", lost);

      return () => {
        cancelAnimationFrame(frame);
        resized.disconnect();
        watching.disconnect();
        window.removeEventListener("pointermove", move);
        view.removeEventListener("webglcontextlost", lost);
        delete nav.dataset.solid;
        slabs.forEach((s) => s.style.removeProperty("transform"));
        gl.deleteBuffer(buffer);
      };
    }
  }, [onFail]);

  return <canvas ref={canvas} className="hero-solid" aria-hidden="true" />;
}
