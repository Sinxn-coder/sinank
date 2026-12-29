import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { JsonLd } from "../../../components/JsonLd";
import { PostArt } from "../../../components/PostArt";
import { Source } from "../../../components/PostParts";
import { Reveal } from "../../../components/Reveal";
import { SiteHeader } from "../../../components/SiteHeader";
import { posts, showDate } from "../../../lib/posts";
import { identity, pageMeta, postData, trail } from "../../../lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

const find = (slug: string) => posts.find((p) => p.slug === slug)!;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = find((await params).slug);
  const meta = pageMeta(`${post.search} | Sinan K`, post.description, `/blogs/${post.slug}`, `/og/${post.slug}.jpg`);
  return {
    ...meta,
    openGraph: { ...meta.openGraph, title: post.title, type: "article", publishedTime: post.date, authors: ["Sinan K"] },
    twitter: { ...meta.twitter, title: post.title },
  };
}

export default async function PostPage({ params }: Props) {
  const post = find((await params).slug);
  const next = posts[(posts.indexOf(post) + 1) % posts.length];
  const path = `/blogs/${post.slug}`;

  return (
    <>
      <JsonLd graph={[...identity, postData(post), trail(["Blog", "/blogs"], [post.title, path])]} />
      <SiteHeader />
      <main id="main" className="post" style={{ "--tone": `var(--${post.tone})` } as CSSProperties}>
        <span className="post-progress" aria-hidden="true" />
        <article>
          <header className="post-hero">
            <div>
              <h1>{post.title}</h1>
              <div className="post-author">
                <Image src="/sinan-face.webp" alt="" width={56} height={56} />
                <p>
                  <Link href="/#about">Sinan K</Link>
                  <span className="post-meta"><time dateTime={post.date}>{showDate(post.date)}</time><span>{post.minutes} min read</span></span>
                </p>
              </div>
            </div>
            <Reveal className="post-cover"><PostArt name={post.art} /></Reveal>
          </header>

          <div className="post-body">
            <nav aria-label="In this article">
              <p>In this article</p>
              <ol>{post.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}</ol>
            </nav>
            <div className="post-text">
              <p className="post-lead">{post.lead}</p>
              {post.sections.map((s) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
                  <h2 id={`${s.id}-title`}>{s.title}</h2>
                  {s.body}
                </section>
              ))}
              <footer>
                <h2>Sources</h2>
                <ul>{post.sources.map(([name, href]) => <li key={href}><Source href={href}>{name}</Source></li>)}</ul>
                <p>Spotted a mistake, or have a project in mind? <Link href="/#contact">Send me a message</Link>.</p>
              </footer>
            </div>
          </div>
        </article>

        {next !== post && (
          <Link className="post-next" href={`/blogs/${next.slug}`} style={{ "--tone": `var(--${next.tone})` } as CSSProperties}>
            <span>Read next</span>
            <strong>{next.title}</strong>
          </Link>
        )}
      </main>
    </>
  );
}
