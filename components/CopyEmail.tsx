"use client";

import { FiCheck, FiCopy } from "react-icons/fi";
import { useEffect, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const t = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(t);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <button type="button" className="copy" data-umami-event="Copy email" onClick={copy}>
      {status === "copied" ? <FiCheck key="done" className="copy-done" aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      <span aria-live="polite">
        {status === "copied" ? "Email copied" : status === "failed" ? "Couldn’t copy, select it instead" : "Copy email"}
      </span>
    </button>
  );
}
