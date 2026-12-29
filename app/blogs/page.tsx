import Link from "next/link";
import type { CSSProperties } from "react";
import { JsonLd } from "../../components/JsonLd";
import { PostArt } from "../../components/PostArt";
import { Reveal } from "../../components/Reveal";
import { SiteHeader } from "../../components/SiteHeader";
import { posts, showDate } from "../../lib/posts";
import { blogData, identity, pageMeta, trail } from "../../lib/seo";

export const metadata = pageMeta(
  "Blog on AI, software and small business | Sinan K",
  "Clear, researched articles by Sinan K on AI, building software and helping small businesses get found online.",
  "/blogs", "blog", "Blog by Sinan K");

export default function Blog() {
  return (
    <>
      <JsonLd graph={[...identity, blogData, trail(["Blog", "/blogs"])]} />
      <SiteHeader />
      <main id="main" className="blog">
        <div className="blog-intro">
          <h1>Blog</h1>
          <p>What I’m learning about AI, software and running a business online. Every article lists its sources.</p>
        </div>
        <ul>
          {posts.map((p) => (
            <li key={p.slug} style={{ "--tone": `var(--${p.tone})` } as CSSProperties}>
              <Reveal className="blog-cover"><PostArt name={p.art} /></Reveal>
              <div>
                <h2><Link href={`/blogs/${p.slug}`}>{p.title}</Link></h2>
                <p>{p.description}</p>
                <p className="post-meta"><time dateTime={p.date}>{showDate(p.date)}</time><span>{p.minutes} min read</span></p>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
