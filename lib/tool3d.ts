const VERTEX = `attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

// Each tool is a shape and its colours. Distances are in half-heights of the canvas.
const MAGNIFIER = `
#define LENS
float tube(vec3 p, float low, float high, float r, float soft) {
  vec2 d = vec2(length(p.xz) - r, abs(p.y - (low + high) * 0.5) - (high - low) * 0.5) + soft;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - soft;
}
float ring(vec3 p) {
  vec2 d = abs(vec2(length(p.xy) - 0.41, p.z)) - vec2(0.022, 0.07);
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 0.036;
}
float collar(vec3 p) { return tube(p, -0.62, -0.44, 0.078, 0.02); }
float handle(vec3 p) { return tube(p, -1.7, -0.6, 0.1 + 0.02 * smoothstep(-0.6, -1.0, p.y), 0.045); }
float shape(vec3 p) { return min(ring(p), min(collar(p), handle(p))); }
vec3 toneAt(vec3 p) {
  float r = ring(p), c = collar(p), h = handle(p);
  if (r < c && r < h) return vec3(0.663, 0.522, 0.961);
  return c < h ? vec3(0.2, 0.06, 0.18) : vec3(0.969, 0.561, 0.875);
}`;

const SPANNER = `
float box(vec2 p, vec2 size) { vec2 d = abs(p) - size; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float plate(float flat2, float z, float deep, float soft) {
  vec2 d = vec2(flat2, abs(z) - deep);
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - soft;
}
float jaw(vec3 p) {
  float head = length(p.xy) - 0.4, bar = box(p.xy - vec2(0.0, -0.9), vec2(0.085, 0.65));
  float k = clamp(0.5 + 0.5 * (bar - head) / 0.16, 0.0, 1.0);
  float body = mix(bar, head, k) - 0.16 * k * (1.0 - k);
  float slot = max(box(p.xy - vec2(0.0, 0.32), vec2(0.17, 0.4)), -p.y - 0.02 - 0.35 * (0.17 - abs(p.x)));
  return plate(max(body, 0.035 - slot), p.z, 0.05, 0.03);
}
float grip(vec3 p) { return plate(box(p.xy - vec2(0.0, -1.2), vec2(0.1, 0.55)), p.z, 0.075, 0.05); }
float shape(vec3 p) { return min(jaw(p), grip(p)) * 0.9; }
vec3 toneAt(vec3 p) { return jaw(p) < grip(p) ? vec3(1.0, 0.722, 0.0) : vec3(1.0, 0.365, 0.494); }`;

// Follows one ray per pixel in steps until it reaches the tool's surface.
const fragment = (tool: string) => `
precision highp float;
uniform vec2 uRes, uAt;
uniform mat3 uTurn;
${tool}

vec3 normalAt(vec3 p) {
  vec2 e = vec2(0.0012, -0.0012);
  return normalize(e.xyy * shape(p + e.xyy) + e.yyx * shape(p + e.yyx) + e.yxy * shape(p + e.yxy) + e.xxx * shape(p + e.xxx));
}

// The same tall window that shines on the glass slabs of the home page.
float window(vec3 r) {
  vec2 p = r.xy / max(abs(r.z), 0.25) - vec2(-0.45, 0.35);
  float u = p.x + p.y * 0.4;
  return (smoothstep(0.2, 0.15, abs(u)) + 0.7 * smoothstep(0.06, 0.03, abs(u - 0.32))) * smoothstep(1.3, 0.9, abs(p.y));
}

void main() {
  vec2 px = (gl_FragCoord.xy * 2.0 - uRes) / uRes.y;
  vec3 eye = vec3(0.0, 0.0, 5.0), ray = normalize(vec3(px, -5.0));
  vec3 o = uTurn * (eye - vec3(uAt, 0.0)), d = uTurn * ray;
  vec3 key = uTurn * normalize(vec3(-0.5, 0.8, 0.75));

  vec4 color = vec4(0.0);
  // Rays that only just miss still count for part of a pixel, which keeps the outline smooth.
  float t = 3.4, near, pixel = 0.4 / uRes.y, miss = 1e9, closest = t;
  // Most of the picture is empty, so rays that pass well clear of the tool stop here.
  vec3 across = cross(d, vec3(0.0, 1.0, 0.0));
  if (abs(dot(o, across)) / max(length(across), 0.001) > 0.56) { gl_FragColor = vec4(0.0); return; }
  for (int i = 0; i < 72; i++) {
    near = shape(o + d * t);
    if (near / t < miss) { miss = near / t; closest = t; }
    if (near < 0.0008) { miss = 0.0; break; }
    t += near;
    if (t > 7.0) break;
  }
  float cover = clamp(1.25 - miss / pixel, 0.0, 1.0);
  t = closest;
  if (cover > 0.0) {
    vec3 p = o + d * t, n = normalAt(p);
    vec3 tone = toneAt(p);
    float lit = 0.5 + 0.5 * dot(n, key);
    float fresnel = pow(1.0 - clamp(dot(n, -d), 0.0, 1.0), 3.0);
    vec3 r3 = reflect(d, n) * uTurn;
    vec3 body = mix(tone * tone * 0.72, tone, smoothstep(0.1, 0.75, lit)) + 0.12 * lit * lit;
    color = vec4(mix(body, vec3(1.0), min(0.6 * window(r3) + 0.3 * fresnel, 0.8)) * cover, cover);
  }

#ifdef LENS
  // The lens: a thin curved sheet, clear in the middle and brighter at its rim.
  float tl = -o.z / d.z;
  vec2 l = (o + d * tl).xy / 0.4;
  float far = length(l);
  if (far < 1.0 && (cover == 0.0 || tl < t)) {
    vec3 n = normalize(vec3(l * 0.6, 1.0));
    n *= -sign(dot(n, d));
    float shine = 0.75 * window(reflect(d, n) * uTurn) + 0.35 * window(reflect(d, n * vec3(-1.0, -1.0, 1.0)) * uTurn);
    float edge = smoothstep(0.55, 1.0, far);
    vec4 sheet = vec4(mix(vec3(0.72, 0.62, 0.98), vec3(1.0), 0.35), 0.2 + 0.4 * edge);
    sheet = mix(sheet, vec4(1.0), min(shine, 0.85));
    color = vec4(sheet.rgb * sheet.a + color.rgb * (1.0 - sheet.a), sheet.a + color.a * (1.0 - sheet.a));
  }
#endif
  gl_FragColor = color;
}`;

const TOOLS = {
  // Looks left, then right.
  magnifier: {
    source: MAGNIFIER,
    moves: [[0.8, 0], [1.7, -1], [2, -1], [3.2, 1], [3.5, 1], [4.6, 0]],
    pose: (k: number) => ({ yaw: -0.5 + k * 0.45, roll: 0.42 - k * 0.3, x: -0.12 + k * 0.2 }),
  },
  // Tightens something twice, pulling hard one way and easing back.
  spanner: {
    source: SPANNER,
    moves: [[0.8, 0], [1.4, -1], [2, 1], [2.7, -1], [3.3, 1], [4.4, 0]],
    pose: (k: number) => ({ yaw: -0.55 + k * 0.12, roll: 0.36 + k * 0.42, x: -0.08 }),
  },
};
export type Tool = keyof typeof TOOLS;
const END = 5;

// Where the tool is in its moves. Seconds and position, eased so it never starts or stops sharply.
const along = (moves: number[][], time: number) => {
  const i = moves.findIndex(([at]) => at > time);
  if (i < 1) return 0;
  const [[from, a], [to, b]] = [moves[i - 1], moves[i]];
  const k = (time - from) / (to - from);
  return a + (b - a) * k * k * k * (k * (k * 6 - 15) + 10);
};

/** Draws the tool, plays its moves once, then only redraws while the mouse moves. */
export function startTool(view: HTMLCanvasElement, name: Tool) {
  const tool = TOOLS[name];
  const gl = view.getContext("webgl", { antialias: false, depth: false });
  if (!gl) return () => {};
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const background = gl.getExtension("KHR_parallel_shader_compile");
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment(tool.source)]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "p");
  gl.linkProgram(program);

  let frame = 0, last = 0, clock = still ? END : 0, slow = 0, counted = 0;
  let scale = Math.min(Math.max(window.devicePixelRatio, 1.5), 2.5);
  const aim = { x: 0, y: 0 }, look = { x: 0, y: 0 }, speed = { x: 0, y: 0 };
  let at: Record<"res" | "at" | "turn", WebGLUniformLocation | null>;

  const measure = () => {
    // Large screens get no more pixels than a graphics chip can redraw comfortably.
    scale = Math.min(scale, Math.sqrt(9e5 / Math.max(view.clientWidth * view.clientHeight, 1)));
    view.width = Math.max(1, Math.round(view.clientWidth * scale));
    view.height = Math.max(1, Math.round(view.clientHeight * scale));
    gl.viewport(0, 0, view.width, view.height);
    gl.uniform2f(at.res, view.width, view.height);
  };

  const draw = (now: number) => {
    frame = 0;
    const gap = last ? now - last : 16;
    last = now;
    const dt = Math.min(gap, 50) / 1000;
    clock = Math.min(clock + dt, END);

    // Too slow: draw fewer pixels, and if that isn't enough skip to the resting pose.
    slow += gap;
    if (++counted === 20) {
      if (slow / counted > 24) {
        if (scale < 0.9) clock = END;
        scale = Math.max(scale * 0.7, 0.8);
        measure();
      }
      slow = counted = 0;
    }

    // A soft spring, so it eases into following the mouse as well as out of it.
    for (const axis of ["x", "y"] as const) {
      speed[axis] += ((aim[axis] - look[axis]) * 30 - speed[axis] * 11) * dt;
      look[axis] += speed[axis] * dt;
    }
    const pose = tool.pose(along(tool.moves, clock));

    const yaw = pose.yaw + look.x * 0.55;
    const pitch = 0.12 + look.y * 0.35;
    const roll = pose.roll - look.x * 0.12;
    const [cy, sy, cp, sp, cr, sr] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch), Math.cos(roll), Math.sin(roll)];
    // World to tool, stored by column: roll first in the tool, then pitch, then yaw.
    gl.uniformMatrix3fv(at.turn, false, [
      cy * cr + sy * sp * sr, -cy * sr + sy * sp * cr, sy * cp,
      cp * sr, cp * cr, -sp,
      -sy * cr + cy * sp * sr, sy * sr + cy * sp * cr, cy * cp,
    ]);
    gl.uniform2f(at.at, pose.x + look.x * 0.08, 0.42);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    view.dataset.on = "true";

    if (clock < END || Math.abs(aim.x - look.x) + Math.abs(aim.y - look.y) + Math.abs(speed.x) + Math.abs(speed.y) > 0.004) ask();
    else last = 0;
  };
  const ask = () => { frame ||= requestAnimationFrame(draw); };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || still) return;
    aim.x = (e.clientX / window.innerWidth - 0.5) * 2;
    aim.y = (e.clientY / window.innerHeight - 0.5) * 2;
    ask();
  };
  const resized = new ResizeObserver(() => { measure(); ask(); });

  // Asking for the result too early would freeze the page, so wait until it's ready.
  let waiting = 0;
  const ready = () => {
    if (background && !gl.getProgramParameter(program, background.COMPLETION_STATUS_KHR)) {
      waiting = window.setTimeout(ready, 50);
      return;
    }
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    at = { res: gl.getUniformLocation(program, "uRes"), at: gl.getUniformLocation(program, "uAt"), turn: gl.getUniformLocation(program, "uTurn") };
    resized.observe(view);
    window.addEventListener("pointermove", move, { passive: true });
  };
  // The slabs finish rising first.
  waiting = window.setTimeout(ready, still ? 0 : 700);

  return () => {
    clearTimeout(waiting);
    cancelAnimationFrame(frame);
    resized.disconnect();
    window.removeEventListener("pointermove", move);
    gl.deleteProgram(program);
  };
}
