"use client";

import { Broken } from "../components/Broken";
import { anek } from "../lib/font";
import "./globals.css";

/** The last resort: replaces the whole page when even the shared layout has crashed. */
export default function GlobalError() {
  return (
    <html lang="en" className={anek.variable}>
      <body>
        <Broken retry={() => window.location.reload()} />
      </body>
    </html>
  );
}
