"use client";

import { Broken } from "../components/Broken";
import { SiteHeader } from "../components/SiteHeader";

export default function PageError() {
  return (
    <>
      <SiteHeader />
      <Broken retry={() => window.location.reload()} />
    </>
  );
}
