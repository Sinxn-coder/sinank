import Link from "next/link";
import type { CSSProperties } from "react";
import { posts } from "../lib/posts";
import { PostArt } from "./PostArt";
import { Reveal } from "./Reveal";

/** The two newest articles. */
export const FromBlog = () => (
  <section className="from-blog" aria-labelledby="from-blog-title">
    <div>
      <h2 id="from-blog-title">From the blog</h2>
      <Link className="text-link" href="/blogs">All articles</Link>
    </div>
    <ul>
      {posts.slice(0, 2).map((p) => (
        <li key={p.slug} style={{ "--tone": `var(--${p.tone})` } as CSSProperties}>
          <Reveal className="blog-cover"><PostArt name={p.art} /></Reveal>
          <div>
            <h3><Link href={`/blogs/${p.slug}`}>{p.title}</Link></h3>
            <p>{p.minutes} min read</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);
