"use client";

import { Broken } from "../../components/Broken";

// Opened at its own address there is nothing to reload, so go home instead.
export const BrokenPage = () => (
  <Broken retry={() => { if (window.location.pathname === "/500") window.location.assign("/"); else window.location.reload(); }} />
);
