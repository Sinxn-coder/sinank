import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BillSplit } from "../../../components/BillSplit";
import { Reveal } from "../../../components/Reveal";
import { SiteHeader } from "../../../components/SiteHeader";
import { JsonLd } from "../../../components/JsonLd";
import { cases } from "../../../lib/cases";
import { projects, reviews, workOrder } from "../../../lib/content";
import { identity, pageMeta, projectData, trail } from "../../../lib/seo";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => workOrder.map((id) => ({ id }));

const find = (id: string) => projects.find((p) => p.id === id)!;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { summary } = find(id);
  return pageMeta(`${cases[id].search} | Sinan K`, summary, `/work/${id}`, id, cases[id].search);
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = find(id);
  const story = cases[id];
  const next = find(workOrder[(workOrder.indexOf(id) + 1) % workOrder.length]);
  // Only the live products have a web address to show in the window.
  const address = project.link.href && project.link.label === "Visit site" ? new URL(project.link.href).host : project.name;
  const review = story.review ? reviews.find((r) => r.project === id && r.quote) : undefined;

  return (
    <>
      <JsonLd graph={[...identity, projectData(id), trail([project.name, `/work/${id}`])]} />
      <SiteHeader />
      <main id="main" className={`case tone-${id}`}>
        <section className="case-hero">
          <div className="case-intro">
            <h1>{project.name}</h1>
            <p>{project.summary}</p>
            {project.link.href ? <a
              className="button"
              href={project.link.href}
              target="_blank"
              rel="noreferrer"
              data-umami-event="Project link"
              data-umami-event-project={project.name}
            >
              {project.link.label}
            </a> : <p className="soon">{project.link.label}</p>}
          </div>
          {story.phones ? (
            <div className="case-show case-phones" role="img" aria-label={project.alt}>
              {story.phones.map((src) => <Image key={src} src={src} alt="" width={520} height={1066} preload />)}
            </div>
          ) : <div className="case-show">
            <div className="case-window">
              <p>{address}</p>
              <Image src={`/work/${id}-wide.webp`} alt={project.alt} width={1600} height={1000} preload />
            </div>
            {/* DevDeck is a desktop app, so it has no phone version to show. */}
            {id !== "devdeck" && (
              <Image className="case-phone" src={`/work/${id}-mobile.webp`} alt="" width={520} height={1066} loading="eager" />
            )}
          </div>}
        </section>

        <dl className="case-facts">
          <div><dt>Made for</dt><dd>{story.client}</dd></div>
          <div><dt>Built with</dt><dd>{project.stack}</dd></div>
          <div><dt>Status</dt><dd>{story.status}</dd></div>
        </dl>

        <section className="case-brief">
          <div><h2>The brief</h2><p>{story.brief}</p></div>
          <div><h2>What I built</h2><p>{story.answer}</p></div>
        </section>

        {story.split && (
          <section className="case-highlight case-split">
            <div>
              <h2>{story.split.title}</h2>
              <p>{story.split.text}</p>
            </div>
            <BillSplit />
          </section>
        )}

        {story.highlight && (
          <section className="case-highlight">
            <div>
              <h2>{story.highlight.title}</h2>
              <p>{story.highlight.text}</p>
            </div>
            <Reveal className="chat">
              <figure>
              <p className="chat-ask">{story.highlight.ask}</p>
              <div>
                <span className="chat-typing" aria-hidden="true"><b /><b /><b /></span>
                <p className="chat-reply">{story.highlight.reply}</p>
              </div>
              <figcaption>An example of how a request works</figcaption>
              </figure>
            </Reveal>
          </section>
        )}

        <section className="case-shots" aria-label="Inside the product">
          {story.shots.map((s) => {
            const [width, height] = s.size ?? [1280, 800];
            return (
              <article key={s.image} className="case-shot" data-tall={height > width || undefined}>
                <Reveal className="case-frame"><Image src={s.image} alt={s.alt} width={width} height={height} /></Reveal>
                <div>
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                </div>
              </article>
            );
          })}
        </section>

        <section className="case-end">
          <div>
            <h2>Also in there</h2>
            <ul>{story.also.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h2>Where it stands</h2>
            <p>{story.now}</p>
            {review && (
              <blockquote>
                <p>&ldquo;{review.quote}&rdquo;</p>
                <footer><strong>{review.name || project.name}</strong>{review.name && review.role && <><br />{review.role}</>}</footer>
              </blockquote>
            )}
            <Link className="text-link" href="/#contact">Start a project like this</Link>
          </div>
        </section>

        <Link className={`case-next tone-${next.id}`} href={`/work/${next.id}`}>
          <span>Next project</span>
          <strong>{next.name}</strong>
          <Image src={next.image} alt="" width={1280} height={800} />
        </Link>
      </main>
    </>
  );
}
