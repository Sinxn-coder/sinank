import type { Metadata } from "next";
import Link from "next/link";
import { ErrorScene } from "../components/ErrorScene";
import { SiteHeader } from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Page not found | Sinan K",
  description: "This page doesn’t exist. Go to the home page, see the work or read the blog.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <ErrorScene code="404" title="I looked. This page isn’t here." text="The link may be old, or the address may have a small mistake in it. Everything else is where it should be.">
        <Link className="button" href="/">Go to the home page</Link>
        <Link className="text-link" href="/#work">See my work</Link>
        <Link className="text-link" href="/blogs">Read the blog</Link>
      </ErrorScene>
    </>
  );
}
