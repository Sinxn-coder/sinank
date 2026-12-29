"use client";

import { useEffect, useRef } from "react";
import type { Tool } from "../lib/tool3d";

/** The 3D object on the error pages. Its code is only downloaded when one of them is shown. */
export function Tool3D({ name }: { name: Tool }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let gone = false, stop: (() => void) | undefined;
    import("../lib/tool3d").then(({ startTool }) => {
      if (!gone && canvas.current) stop = startTool(canvas.current, name);
    }).catch(() => {}); // The page works without it.
    return () => { gone = true; stop?.(); };
  }, [name]);

  return <canvas ref={canvas} />;
}
