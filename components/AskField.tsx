"use client";

import { useState, type FormEvent } from "react";
import { contact } from "../lib/content";

/** For anything the list doesn't cover: opens WhatsApp with the question already written. */
export function AskField() {
  const [question, setQuestion] = useState("");
  const send = (e: FormEvent) => {
    e.preventDefault();
    const text = question.trim() ? `Hi Sinan, I have a question: ${question.trim()}` : "Hi Sinan, I have a question.";
    window.open(`${contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };
  return (
    <form className="ask" onSubmit={send}>
      <label htmlFor="ask">Ask your own question</label>
      <textarea
        id="ask"
        rows={2}
        maxLength={300}
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={(e) => {
          if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
          e.preventDefault();
          e.currentTarget.form?.requestSubmit();
        }}
        placeholder="Can you redesign my old website?"
        enterKeyHint="send"
      />
      <button className="button" type="submit" data-umami-event="WhatsApp" data-umami-event-from="Question">Ask on WhatsApp</button>
    </form>
  );
}
