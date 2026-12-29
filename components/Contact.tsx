"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FiGithub, FiInstagram, FiMail, FiPhone } from "react-icons/fi";
import { contact, needs } from "../lib/content";
import { useSeen } from "../lib/useSeen";
import { CopyEmail } from "./CopyEmail";
import { TypingHint } from "./TypingHint";

// Where two slabs overlap, the colours multiplied. Set by hand because live blending is slow.
const mixes = ["#ff4300", "#2f8a00", "#1f6476", "#a44bd6"];

const order = (n: number) => ({ "--o": n }) as CSSProperties;

export function Contact() {
  const [need, setNeed] = useState(0);
  const [business, setBusiness] = useState("");
  const [touched, setTouched] = useState(false);
  const [focused, setFocused] = useState(false);
  const copy = useRef<HTMLDivElement>(null);
  const slabs = useRef<HTMLDivElement>(null);
  const copySeen = useSeen(copy);
  const slabsSeen = useSeen(slabs);

  // Runs through the choices once to show they can be picked. Stops as soon as the visitor joins in.
  useEffect(() => {
    if (!slabsSeen || touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const play = () => {
      window.removeEventListener("scroll", wait);
      timers = [1, 2, 3, 4, 0].map((n, i) => setTimeout(() => setNeed(n), i * 1000));
    };
    // Holds until the page has stopped moving, so it never competes with scrolling.
    let still = setTimeout(play, 1100);
    const wait = () => {
      clearTimeout(still);
      still = setTimeout(play, 500);
    };
    window.addEventListener("scroll", wait, { passive: true });
    return () => {
      clearTimeout(still);
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", wait);
    };
  }, [slabsSeen, touched]);

  const picked = needs[need];
  const message = `Hi Sinan, I need ${picked.phrase} for my ${business.trim() || "business"}.`;
  const text = encodeURIComponent(message);
  const subject = encodeURIComponent(`New project: ${picked.label}`);

  return (
    <section id="contact" className={`contact tone-${picked.tone}`} aria-labelledby="contact-title">
      <div className="contact-copy" ref={copy} data-seen={copySeen || undefined}>
        <h2 id="contact-title">Have something in mind?</h2>
        <p className="contact-message">
          {["Hi", "Sinan,", "I", "need"].map((word, i) => (
            <span key={word}>
              <span className="contact-word" style={order(i)}>{word}</span>{" "}
            </span>
          ))}
          <span className="contact-word contact-pick" style={order(4)}>
            <span className="contact-need" key={picked.label}>{picked.phrase}</span>
          </span>{" "}
          <span className="contact-word contact-for" style={order(5)}>
            for my{" "}
            <span className="contact-field" data-empty={!business || undefined}>
              {business ? <span className="contact-hint" aria-hidden="true">{business}</span> : <TypingHint still={focused} />}
              <input
              type="text"
              value={business}
              onFocus={() => { setTouched(true); setFocused(true); }}
              onBlur={() => setFocused(false)}
              onChange={(e) => setBusiness(e.target.value)}
              aria-label="Your type of business"
              onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
              enterKeyHint="done"
              maxLength={32}
              autoComplete="off"
              />
            </span>
          </span>
        </p>
      </div>

      <div className="contact-actions contact-word" style={order(7)} data-seen={copySeen || undefined}>
        <a className="button" href={`${contact.whatsapp}?text=${text}`} target="_blank" rel="noreferrer" data-umami-event="WhatsApp" data-umami-event-need={needs[need].label}>
          Send on WhatsApp
        </a>
        <a className="button button-outline" href={`mailto:${contact.email}?subject=${subject}&body=${text}`} data-umami-event="Email" data-umami-event-need={needs[need].label}>
          Send by email
        </a>
      </div>

      <div
        className="needs"
        onPointerDown={() => setTouched(true)}
        role="radiogroup" aria-labelledby="needs-title" ref={slabs} data-seen={slabsSeen || undefined}>
        <p id="needs-title">Pick what you need</p>
        {needs.map((n, i) => (
          <label
            key={n.label}
            className={`tone-${n.tone}`}
            data-side={i < need ? "right" : i > need ? "left" : undefined}
            style={{ "--away": Math.abs(i - need), "--mix": mixes[i < need ? i : i - 1] } as CSSProperties}
          >
            <input type="radio" name="need" checked={need === i} onChange={() => { setTouched(true); setNeed(i); }} />
            <span>{n.label}</span>
          </label>
        ))}
      </div>

      <footer data-seen={slabsSeen || undefined}>
        <p>Sinan K</p>
        <ul>
          <li className="tone-minibakes" style={order(0)}>
            <a href={`mailto:${contact.email}`} data-umami-event="Email"><FiMail aria-hidden="true" />{contact.email}</a>
          </li>
          <li className="tone-minibakes" style={order(1)}><CopyEmail email={contact.email} /></li>
          <li className="tone-aynal" style={order(2)}>
            <a href={contact.tel} data-umami-event="Phone"><FiPhone aria-hidden="true" />{contact.phone}</a>
          </li>
          <li className="tone-chatishai" style={order(3)}>
            <a href={contact.github} target="_blank" rel="noreferrer"><FiGithub aria-hidden="true" />GitHub</a>
          </li>
          <li className="tone-devdeck" style={order(4)}>
            <a href={contact.instagram} target="_blank" rel="noreferrer"><FiInstagram aria-hidden="true" />Instagram</a>
          </li>
        </ul>
      </footer>
    </section>
  );
}
