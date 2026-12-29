import type { MetadataRoute } from "next";
import { workOrder } from "../lib/content";
import { posts } from "../lib/posts";
import { localPage, site } from "../lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[`${site}/`, `${site}${localPage}`, ...workOrder.map((id) => `${site}/work/${id}`), `${site}/blogs`].map((url) => ({ url })),
    ...posts.map((p) => ({ url: `${site}/blogs/${p.slug}`, lastModified: p.date })),
  ];
}
