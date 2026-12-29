"use client";

import { useEffect, useRef, useState } from "react";
import {
  SiDocker, SiExpress, SiFigma, SiFirebase, SiFlutter, SiGit, SiJavascript, SiMongodb, SiMysql, SiNextdotjs,
  SiNodedotjs, SiPostgresql, SiPython, SiReact, SiSupabase, SiTailwindcss, SiTauri, SiTypescript,
} from "react-icons/si";
import { intro, timeline } from "../lib/content";

const skills = [
  [
    ["React", SiReact], ["Next.js", SiNextdotjs], ["TypeScript", SiTypescript], ["JavaScript", SiJavascript],
    ["Tailwind CSS", SiTailwindcss], ["Flutter", SiFlutter], ["Tauri", SiTauri], ["Figma", SiFigma], ["Git", SiGit],
  ],
  [
    ["Node.js", SiNodedotjs], ["Express", SiExpress], ["Python", SiPython], ["PostgreSQL", SiPostgresql],
    ["Supabase", SiSupabase], ["Firebase", SiFirebase], ["MySQL", SiMysql], ["MongoDB", SiMongodb],
    ["Docker", SiDocker],
  ],
] as const;

const words = intro.split(" ");
const clamp = (n: number) => Math.min(Math.max(n, 0), 1);

export function About() {
  const [lit, setLit] = useState(0);
  const [climbed, setClimbed] = useState(false);
  const lead = useRef<HTMLParagraphElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  const rows = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const view = window.innerHeight;
      if (lead.current) {
        const { top, height } = lead.current.getBoundingClientRect();
        // Starts as the text enters, done while it is still comfortably in view.
        setLit(Math.round(clamp((view * 0.85 - top) / (view * 0.45 + height * 0.5)) * words.length));
      }
      if (steps.current && steps.current.getBoundingClientRect().top < view * 0.6) setClimbed(true);
      if (rows.current) {
        const { top, height } = rows.current.getBoundingClientRect();
        // Moves only while both rows are fully on screen, so every name gets seen.
        const start = view * 0.95 - height;
        // The page can run out of scroll before the rows get this high.
        const left = document.documentElement.scrollHeight - view - window.scrollY;
        const end = Math.max(view * 0.3, top - left + 8);
        const passed = clamp((start - top) / (start - end));
        Array.from(rows.current.children).forEach((row, i) => {
          const list = row as HTMLElement;
          const spare = Math.max(list.scrollWidth - rows.current!.clientWidth, 0);
          list.style.transform = `translateX(${-spare * (i % 2 ? 1 - passed : passed)}px)`;
        });
      }
    };
    const request = () => {
      frame ||= requestAnimationFrame(update);
    };
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <h2 id="about-title">About me</h2>
      <p className="about-lead" ref={lead}>
        {words.map((word, i) => (
          <span key={i} data-lit={i < lit || undefined}>
            {word}{" "}
          </span>
        ))}
      </p>

      <div className="about-climb">
        <div className="about-more">
          <p>
            I work through <a href="https://etriq.online" target="_blank" rel="noreferrer">Etriq</a>, the studio I
            founded. I hold certificates in full-stack development from Microsoft, Flutter from Google and web
            development from Meta.
          </p>
          <a className="button" href="/Sinan_K_Resume.pdf" download>Download my resume</a>
        </div>
        <ol className="steps" ref={steps} data-climbed={climbed || undefined}>
          {timeline.map(([year, text]) => (
            <li key={year}>
              <div>
                <strong>{year}</strong>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <h3 className="skills-title">What I work with</h3>
      <div className="skills" ref={rows}>
        {skills.map((row, i) => (
          <ul key={i}>
            {row.map(([name, Icon]) => (
              <li key={name}>
                <Icon aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
