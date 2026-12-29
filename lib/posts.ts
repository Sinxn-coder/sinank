import type { ReactNode } from "react";
import { aiGrowth } from "../posts/ai-growth-2026";
import { getFound } from "../posts/get-found-on-google";

export type Post = {
  slug: string;
  title: string;
  /** Shorter title for search results. */
  search: string;
  description: string;
  /** Year-month-day. */
  date: string;
  minutes: number;
  tone: "ruby" | "marigold" | "leaf" | "grape" | "orchid";
  /** A drawing in components/PostArt.tsx. */
  art: string;
  lead: string;
  sections: { id: string; title: string; body: ReactNode }[];
  sources: [name: string, href: string][];
};

// Newest first. To add a post, copy a file in /posts and list it here.
export const posts: Post[] = [aiGrowth, getFound];

export const showDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
