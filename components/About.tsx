"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FaAws } from "react-icons/fa6";
import {
  SiDocker, SiExpress, SiFigma, SiFirebase, SiFlutter, SiGit, SiGooglecloud, SiJavascript, SiMongodb, SiMysql, SiNextdotjs,
  SiNodedotjs, SiPostgresql, SiPython, SiReact, SiSupabase, SiSwift, SiTailwindcss, SiTauri, SiTypescript,
} from "react-icons/si";
import { intro, timeline } from "../lib/content";
import { useSeen } from "../lib/useSeen";

// Grouped by what each is for, so it makes sense to people who don't write code.
const skills = [
  { use: "Websites", tone: "minibakes", tools: [["React", SiReact], ["Next.js", SiNextdotjs], ["TypeScript", SiTypescript], ["JavaScript", SiJavascript], ["Tailwind CSS", SiTailwindcss]] },
  { use: "Apps", tone: "aynal", tools: [["Flutter", SiFlutter], ["React Native", SiReact], ["Swift", SiSwift], ["Tauri", SiTauri]] },
  { use: "Servers and data", tone: "liblet", tools: [["Node.js", SiNodedotjs], ["Express", SiExpress], ["Python", SiPython], ["PostgreSQL", SiPostgresql], ["Supabase", SiSupabase], ["Firebase", SiFirebase], ["MySQL", SiMysql], ["MongoDB", SiMongodb]] },
  { use: "Hosting and tools", tone: "chatishai", tools: [["AWS", FaAws], ["Google Cloud", SiGooglecloud], ["Docker", SiDocker], ["Git", SiGit], ["Figma", SiFigma]] },
] as const;

const words = intro.split(" ");
const clamp = (n: number) => Math.min(Math.max(n, 0), 1);

export function About() {
  const [climbed, setClimbed] = useState(false);
  const lead = useRef<HTMLParagraphElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  const tools = useRef<HTMLDListElement>(null);
  const toolsSeen = useSeen(tools);

  useEffect(() => {
    let frame = 0;
    let lit = 0;
    const update = () => {
      frame = 0;
      const view = window.innerHeight;
      if (lead.current) {
        const { top, height } = lead.current.getBoundingClientRect();
        // Starts as the text enters, done while it is still comfortably in view.
        const reached = Math.round(clamp((view * 0.85 - top) / (view * 0.45 + height * 0.5)) * words.length);
        // Only the words that changed are touched.
        for (let i = Math.min(lit, reached); i < Math.max(lit, reached); i++) {
          lead.current.children[i].toggleAttribute("data-lit", i < reached);
        }
        lit = reached;
      }
      const climb = steps.current?.getBoundingClientRect();
      if (climb && climb.top < view * 0.6) setClimbed(true);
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
          <span key={i}>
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
          <a className="button" href="/Sinan_K_Resume.pdf" download data-umami-event="Resume">Download my resume</a>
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
      <dl className="skills" ref={tools} data-seen={toolsSeen || undefined}>
        {skills.map((group, i) => (
          <div key={group.use} className={`tone-${group.tone}`} style={{ "--i": i } as CSSProperties}>
            <dt>{group.use}</dt>
            <dd>
              <ul>
                {group.tools.map(([name, Icon]) => (
                  <li key={name}><Icon aria-hidden="true" />{name}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
