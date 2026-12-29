"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { FiMail, FiPhone } from "react-icons/fi";
import { contact, needs, projects } from "../lib/content";

/** A small button that opens a short chat. It steps aside in the contact section. */
export function QuickContact() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [atContact, setAtContact] = useState(false);
  const [nod, setNod] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  const project = projects.find((p) => path === `/work/${p.id}`);
  const hello = project
    ? `Hi Sinan, I saw ${project.name} on your website and I'd like something similar.`
    : "Hi Sinan, I saw your website and I'd like to talk about a project.";

  useEffect(() => {
    // The hero already shows a large portrait, so the small one waits until that has gone.
    const hero = document.querySelector(".hero, .lost");
    const scroll = () => setAtTop(!!hero && window.scrollY < window.innerHeight * 0.7);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    const section = document.getElementById("contact");
    const watch = new IntersectionObserver(([entry]) => {
      setAtContact(entry.isIntersecting);
      if (entry.isIntersecting) setOpen(false);
    }, { rootMargin: "0px 0px -35% 0px" });
    if (section) watch.observe(section);
    return () => {
      window.removeEventListener("scroll", scroll);
      watch.disconnect();
      setAtContact(false);
      setOpen(false);
    };
  }, [path]);

  // A short nod now and then, a few times only. Nothing runs in between.
  useEffect(() => {
    if (open || atContact) return;
    let count = 0;
    let rest: ReturnType<typeof setTimeout>;
    const timer = setInterval(() => {
      if (++count > 5) return clearInterval(timer);
      setNod(true);
      rest = setTimeout(() => setNod(false), 1300);
    }, 9000);
    return () => {
      clearInterval(timer);
      clearTimeout(rest);
      setNod(false);
    };
  }, [open, atContact]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const text = encodeURIComponent(hello);
  return (
    <div className="quick" ref={box} data-open={open || undefined} data-top={atTop || undefined} data-nod={nod || undefined} inert={atContact}>
      <button
        type="button"
        className="quick-toggle"
        ref={toggle}
        aria-expanded={open}
        aria-controls="quick-options"
        aria-label={open ? "Close contact options" : "Message me"}
        onClick={() => setOpen(!open)}
      >
        <span className="quick-fan" aria-hidden="true"><i /><i /><i /><i /></span>
        <span className="quick-face" aria-hidden="true">
          <span className="quick-label">Message me</span>
          <span className="quick-me"><Image src="/sinan-face.webp" alt="" width={200} height={240} /></span>
          <svg viewBox="0 0 28 28">
            <g className="quick-bubble">
              <path d="M3 4H25V20H13L7 25V20H3Z" />
              <circle cx="9" cy="12" r="1.7" />
              <circle cx="14" cy="12" r="1.7" />
              <circle cx="19" cy="12" r="1.7" />
            </g>
            <path className="quick-cross" d="M7 7L21 21M21 7L7 21" />
          </svg>
        </span>
      </button>
      <div id="quick-options" className="quick-chat" inert={!open}>
        <p className="quick-says">
          <span>{project ? `Want something like ${project.name}? Tell me what you need.` : "Hi, I’m Sinan. What can I build for you?"}</span>
          <i aria-hidden="true"><b /><b /><b /></i>
        </p>
        <ul className="quick-answers" aria-label="Answer on WhatsApp">
          {needs.map((need) => (
            <li key={need.label} className={`tone-${need.tone}`}>
              <a href={`${contact.whatsapp}?text=${encodeURIComponent(`Hi Sinan, I need ${need.phrase}.${project ? ` I saw ${project.name} on your website.` : ""}`)}`} target="_blank" rel="noreferrer" data-umami-event="WhatsApp" data-umami-event-from="Quick chat">
                {need.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="quick-ways">
          <li>
            <a href={`${contact.whatsapp}?text=${text}`} target="_blank" rel="noreferrer" data-umami-event="WhatsApp" data-umami-event-from="Quick contact">
              <FaWhatsapp aria-hidden="true" />WhatsApp
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}?subject=${encodeURIComponent("A project for you")}&body=${text}`} data-umami-event="Email" data-umami-event-from="Quick contact">
              <FiMail aria-hidden="true" />Email
            </a>
          </li>
          <li>
            <a href={contact.tel} data-umami-event="Phone" data-umami-event-from="Quick contact">
              <FiPhone aria-hidden="true" />Call
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
