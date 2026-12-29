import Link from "next/link";
import { Source } from "../components/PostParts";
import type { Post } from "../lib/posts";

const local = "https://support.google.com/business/answer/7091";
const rules = "https://support.google.com/business/answer/3038177";
const ai = "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide";
const vitals = "https://web.dev/articles/vitals";

export const getFound: Post = {
  slug: "get-found-on-google",
  title: "How a small business gets found on Google and in AI answers",
  search: "How to get your small business found on Google",
  description: "You can’t pay Google for a better local ranking. Here is what does decide it, what AI answers change, and a checklist you can finish in an afternoon.",
  date: "2026-12-29",
  minutes: 4,
  tone: "orchid",
  art: "local",
  lead: "Someone near you is searching for what you sell. Whether they find you depends on a few things Google describes openly, and most of them are free. This is what its own guidance says, without the tricks.",
  sections: [
    {
      id: "three-things",
      title: "Three things decide local results",
      body: (
        <>
          <p>
            When someone searches for a business nearby, Google mainly weighs <Source href={local}>three things</Source>:
          </p>
          <ul>
            <li><strong>Relevance:</strong> how well your business matches the search. Complete details help Google understand you.</li>
            <li><strong>Distance:</strong> how far you are from the person searching. You can’t change this one.</li>
            <li><strong>Prominence:</strong> how well known you are, including links to your website and your reviews.</li>
          </ul>
          <p>
            Google also says there is no way to request or pay for a better local ranking. If someone sells you a guaranteed
            first place, that is a good reason to walk away.
          </p>
        </>
      ),
    },
    {
      id: "profile",
      title: "Start with your Business Profile",
      body: (
        <>
          <p>
            A Google Business Profile is the box with your photos, hours and reviews that appears in Search and Maps. It
            costs nothing. You can have one if customers visit you, or if you <Source href={rules}>travel to them</Source>.
          </p>
          <p>
            Fill in everything: hours, phone number, service area and what you offer. Add real photos and reply to your
            reviews. Google says both complete information and positive reviews can help.
          </p>
          <p>
            Use your real business name. Adding extra words, such as “Best Cake Shop Kozhikode”, breaks Google’s rules and
            can get the profile suspended.
          </p>
        </>
      ),
    },
    {
      id: "website",
      title: "Give Google a page worth showing",
      body: (
        <>
          <p>
            Your profile gets you noticed. Your website answers the next question. A good page says what you do, where you
            do it, what it costs or how pricing works, and how to order or book. Put that in text, because a price inside
            a photo is hard to search for.
          </p>
          <p>
            Speed matters too, mostly to the person waiting. <Source href={vitals}>Google’s targets</Source> are a main
            image or heading that appears within 2.5 seconds, a response to each tap within 200 milliseconds, and a layout
            that doesn’t jump around. You can test any page for free with PageSpeed Insights.
          </p>
          <p>
            Don’t copy the same page for every town. Google says making pages for every way people might search, mainly to
            influence rankings, breaks its spam policy. One honest page about the area you serve is enough.
          </p>
        </>
      ),
    },
    {
      id: "ai-answers",
      title: "AI answers use the same foundations",
      body: (
        <>
          <p>
            Many searches now show an answer written by AI, with links to the pages behind it. A new industry sells help
            with this under names like AEO and GEO. <Source href={ai}>Google’s own view</Source> is that for its search,
            this is still SEO.
          </p>
          <p>Its guide lists things you can ignore for Google Search:</p>
          <ul>
            <li>Special files for AI, such as llms.txt</li>
            <li>Cutting your writing into tiny pieces</li>
            <li>Rewriting pages just for AI systems</li>
            <li>Chasing fake mentions on other websites</li>
          </ul>
          <p>
            What it does ask for is a page Google can find and index, clear structure, and something worth quoting. Other AI
            tools don’t all publish their rules, but clear facts on a public page are a sensible start anywhere.
          </p>
        </>
      ),
    },
    {
      id: "only-you",
      title: "Write what only you know",
      body: (
        <>
          <p>
            Google draws a line between common advice anyone could write and experience only you have. “Seven tips for
            choosing a cake” is the first kind. “How many people a six-inch cake really feeds, with photos from our
            kitchen” is the second.
          </p>
          <p>
            Your best topics are already in your messages. Take the five questions customers ask most and answer each one
            properly on your website. It helps your ranking, and it saves you from typing the same reply tomorrow.
          </p>
        </>
      ),
    },
    {
      id: "checklist",
      title: "A checklist for one afternoon",
      body: (
        <>
          <ol>
            <li>Create or claim your Google Business Profile and complete every field.</li>
            <li>Add ten real photos of your place, your products or your work.</li>
            <li>Ask three recent customers for an honest review. Don’t offer anything in return.</li>
            <li>Check that your name, phone number and hours match everywhere online.</li>
            <li>Write answers to your five most common questions on your website.</li>
            <li>Add your website to Google Search Console, so you can see what people search to find you.</li>
          </ol>
          <p>
            Then give it time. Nobody can promise you the first position, but most of this list stays useful whatever Google
            changes next. If you run a business around Perambra or Kozhikode and want help with the website
            part, <Link href="/web-developer-perambra">this is what I do</Link>.
          </p>
        </>
      ),
    },
  ],
  sources: [
    ["Tips to improve your local ranking, Google Business Profile Help", local],
    ["Guidelines for representing your business, Google Business Profile Help", rules],
    ["Optimizing your website for generative AI features, Google Search Central", ai],
    ["Web Vitals, web.dev", vitals],
  ],
};
