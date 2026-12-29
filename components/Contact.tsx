"use client";

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { FiGithub, FiInstagram, FiMail, FiPhone } from "react-icons/fi";
import { contact, needs } from "../lib/content";
import { CopyEmail } from "./CopyEmail";

/** True once the element has come far enough into view. */
function useSeen(ref: RefObject<HTMLElement | null>) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -22% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return seen;
}

const order = (n: number) => ({ "--o": n }) as CSSProperties;

export function Contact() {
  const [need, setNeed] = useState(0);
  const [business, setBusiness] = useState("");
  const [touched, setTouched] = useState(false);
  const copy = useRef<HTMLDivElement>(null);
  const slabs = useRef<HTMLDivElement>(null);
  const copySeen = useSeen(copy);
  const slabsSeen = useSeen(slabs);

  // Runs through the choices once to show they can be picked. Stops as soon as the visitor joins in.
  useEffect(() => {
    if (!slabsSeen || touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = [1, 2, 3, 4, 0].map((n, i) => setTimeout(() => setNeed(n), 1300 + i * 750));
    return () => timers.forEach(clearTimeout);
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
          <span className="contact-word" style={order(4)}>
            <span className="contact-need" key={picked.label}>{picked.phrase}</span>
          </span>{" "}
          <span className="contact-word contact-for" style={order(5)}>
            for my{" "}
            <input
              type="text"
              value={business}
              onFocus={() => setTouched(true)}
              onChange={(e) => setBusiness(e.target.value)}
              placeholder="business"
              aria-label="Your type of business"
              size={Math.max(business.length, 8)}
              maxLength={32}
              autoComplete="off"
            />
          </span>
        </p>
        <div className="contact-actions contact-word" style={order(7)}>
          <a className="button" href={`${contact.whatsapp}?text=${text}`} target="_blank" rel="noreferrer">
            Send on WhatsApp
          </a>
          <a className="button button-outline" href={`mailto:${contact.email}?subject=${subject}&body=${text}`}>
            Send by email
          </a>
        </div>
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
            style={{ "--away": Math.abs(i - need) } as CSSProperties}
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
            <a href={`mailto:${contact.email}`}><FiMail aria-hidden="true" />{contact.email}</a>
          </li>
          <li className="tone-minibakes" style={order(1)}><CopyEmail email={contact.email} /></li>
          <li className="tone-aynal" style={order(2)}>
            <a href={contact.tel}><FiPhone aria-hidden="true" />{contact.phone}</a>
          </li>
          <li className="tone-vaaniqa" style={order(3)}>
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
