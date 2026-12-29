"use client";

import { contact } from "../lib/content";
import { ErrorScene } from "./ErrorScene";

/** Shown when a page crashes. Uses full page loads, because the running app may be what broke. */
export function Broken({ retry }: { retry: () => void }) {
  return (
    <>
      <title>Something went wrong | Sinan K</title>
      <ErrorScene code="500" title="Something broke. I’ll fix it." text="It wasn’t you. Trying again often works. If it doesn’t, send me a message and tell me what you were doing.">
        <button className="button" type="button" onClick={retry}>Try again</button>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="text-link" href="/" data-reload>Go to the home page</a>
        <a className="text-link" href={`mailto:${contact.email}`}>Email me</a>
      </ErrorScene>
    </>
  );
}
