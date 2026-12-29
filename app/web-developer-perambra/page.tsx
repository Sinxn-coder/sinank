import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "../../components/JsonLd";
import { Questions } from "../../components/Questions";
import { SiteHeader } from "../../components/SiteHeader";
import { contact } from "../../lib/content";
import { localQuestions } from "../../lib/questions";
import { identity, localData, localPage, pageMeta, questionsData, trail } from "../../lib/seo";

export const metadata = pageMeta(
  "Web Developer for Perambra, Kozhikode | Sinan K",
  "Websites, apps and online stores for shops, clinics, schools and other businesses in Perambra and Kozhikode. Talk to the developer directly, in Malayalam or English.",
  localPage, "perambra", "Websites and apps for Perambra, by Sinan K");

// Each idea points to a project that already does it.
const ideas = [
  { who: "Bakeries, restaurants and shops", text: "Show your menu or products with prices, and take complete orders without answering the same questions all day.", id: "minibakes", proof: "See the bakery store I built" },
  { who: "Clinics, salons and gyms", text: "Let people see your services and which days are free, then send a booking request from their phone.", id: "minibakes", tone: "devdeck", proof: "See class booking in MiniBakes" },
  { who: "Schools and colleges", text: "Replace registers with one system for students and staff, starting with the library.", id: "liblet", proof: "See the campus library system" },
  { who: "Mosques and community groups", text: "Keep family records, contributions and announcements in one private app.", id: "aynal", proof: "See the mosque app" },
];

const hello = encodeURIComponent("Hi Sinan, I found your Perambra page and I'd like to talk about a project.");

export default function LocalPage() {
  return (
    <>
      <JsonLd graph={[...identity, localData, questionsData(localQuestions, localPage), trail(["Web developer for Perambra", localPage])]} />
      <SiteHeader />
      <main id="main" className="case local tone-aynal">
        <section className="case-hero">
          <div className="case-intro">
            <h1>Web developer for Perambra and Kozhikode</h1>
            <p>
              I&rsquo;m Sinan K. I build websites, apps and online stores for businesses in Perambra, across Kozhikode and
              all over Kerala, and you talk to me directly.
            </p>
            <a className="button" href={`${contact.whatsapp}?text=${hello}`} target="_blank" rel="noreferrer" data-umami-event="WhatsApp" data-umami-event-from="Perambra page">
              Message me on WhatsApp
            </a>
          </div>
          <div className="case-device">
            <Image src="/work/minibakes.webp" alt="MiniBakes, an online bakery store built by Sinan K" width={1280} height={800} preload />
          </div>
        </section>

        <section className="local-ideas" aria-labelledby="ideas-title">
          <h2 id="ideas-title">What it could do for you</h2>
          <ul>
            {ideas.map((idea) => (
              <li key={idea.who} className={`tone-${idea.tone ?? idea.id}`}>
                <h3>{idea.who}</h3>
                <p>{idea.text}</p>
                <Link className="text-link" href={`/work/${idea.id}`}>{idea.proof}</Link>
              </li>
            ))}
          </ul>
        </section>

        <Questions title="Before you message me" items={localQuestions}>
          <p>More about cost and timing is on the <Link href="/#questions-title">home page</Link>.</p>
        </Questions>

        <section className="local-end">
          <h2>Tell me about your business</h2>
          <div>
            <a className="button" href={`${contact.whatsapp}?text=${hello}`} target="_blank" rel="noreferrer" data-umami-event="WhatsApp" data-umami-event-from="Perambra page">WhatsApp</a>
            <a className="button button-outline" href={contact.tel} data-umami-event="Phone" data-umami-event-from="Perambra page">Call {contact.phone}</a>
          </div>
        </section>
      </main>
    </>
  );
}
