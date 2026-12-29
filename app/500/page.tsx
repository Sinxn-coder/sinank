import type { Metadata } from "next";
import { SiteHeader } from "../../components/SiteHeader";
import { BrokenPage } from "./BrokenPage";

export const metadata: Metadata = {
  description: "Something went wrong on this website.",
  robots: { index: false, follow: true },
};

/** A plain copy of the error page, for hosts that serve /500.html when the server fails. */
export default function ServerError() {
  return (
    <>
      <SiteHeader />
      <BrokenPage />
    </>
  );
}
