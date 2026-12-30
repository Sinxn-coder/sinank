import type { Metadata } from "next";
import { contact, projects, services } from "./content";
import { posts, type Post } from "./posts";
import type { Question } from "./questions";

export const site = "https://www.sinank.in";
export const localPage = "/web-developer-perambra";

const person = `${site}/#sinan`;
const studio = `${site}/#etriq`;
const website = `${site}/#website`;

export const pageMeta = (title: string, description: string, path: string, image = "home", alt = "Sinan K, web and app developer in Kozhikode"): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    siteName: "Sinan K",
    locale: "en_IN",
    type: "website",
    images: [{ url: `/share/${image}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt }],
  },
  twitter: { card: "summary_large_image", title, description, images: [{ url: `/share/${image}.jpg`, alt }] },
});

// Nearest place first. Only add places you really take work from.
const areaServed = [
  { "@type": "City", name: "Perambra", containedInPlace: { "@type": "AdministrativeArea", name: "Kozhikode district" } },
  { "@type": "City", name: "Kozhikode", alternateName: "Calicut" },
  { "@type": "State", name: "Kerala" },
];

/** Who Sinan is and what Etriq offers. Every page's data points back to these. */
export const identity = [
  {
    "@type": "Person",
    "@id": person,
    name: "Sinan K",
    jobTitle: "Full-stack web and app developer",
    description: "Full-stack web and app developer in Kozhikode, Kerala, and the founder of Etriq.",
    url: `${site}/`,
    image: `${site}/sinan.webp`,
    email: contact.email,
    telephone: contact.tel.slice(4),
    address: { "@type": "PostalAddress", addressLocality: "Kozhikode", addressRegion: "Kerala", addressCountry: "IN" },
    worksFor: { "@id": studio },
    affiliation: { "@type": "CollegeOrUniversity", name: "Manipal University Jaipur" },
    knowsAbout: ["Web development", "Mobile app development", "Flutter", "React", "Next.js", "Supabase", "AI tools", "Interface design"],
    sameAs: [contact.github, contact.instagram],
  },
  {
    "@type": "ProfessionalService",
    "@id": studio,
    name: "Etriq",
    description: "Software studio building websites, apps, online stores, business software and AI tools.",
    url: "https://www.etriq.online/",
    image: `${site}/share/home.jpg`,
    email: contact.email,
    telephone: contact.tel.slice(4),
    founder: { "@id": person },
    foundingDate: "2023",
    address: { "@type": "PostalAddress", addressLocality: "Kozhikode", addressRegion: "Kerala", addressCountry: "IN" },
    areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.text, provider: { "@id": studio } },
      })),
    },
  },
  { "@type": "WebSite", "@id": website, name: "Sinan K", url: `${site}/`, inLanguage: "en", publisher: { "@id": person } },
];

export const questionsData = (questions: Question[], path: string) => ({
  "@type": "FAQPage",
  "@id": `${site}${path}#questions`,
  mainEntity: questions.map((q) => ({
    "@type": "Question",
    name: q.ask,
    acceptedAnswer: { "@type": "Answer", text: q.answer },
  })),
});

export const trail = (...steps: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...steps].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${site}${path}`,
  })),
});

export const homeData = {
  "@type": "ProfilePage",
  "@id": `${site}/#page`,
  url: `${site}/`,
  isPartOf: { "@id": website },
  mainEntity: { "@id": person },
};

export const localData = {
  "@type": "Service",
  name: "Web and app development for Perambra and Kozhikode",
  serviceType: "Web development",
  url: `${site}${localPage}`,
  provider: { "@id": studio },
  areaServed,
};

export const projectData = (id: string) => {
  const p = projects.find((x) => x.id === id)!;
  return {
    "@type": "CreativeWork",
    name: p.name,
    description: p.summary,
    url: `${site}/work/${id}`,
    image: `${site}/share/${id}.jpg`,
    creator: { "@id": person },
    ...(p.link.href && { sameAs: p.link.href }),
  };
};

export const postData = (post: Post) => ({
  "@type": "BlogPosting",
  "@id": `${site}/blogs/${post.slug}#post`,
  headline: post.title,
  description: post.description,
  url: `${site}/blogs/${post.slug}`,
  mainEntityOfPage: `${site}/blogs/${post.slug}`,
  image: `${site}/share/${post.slug}.jpg`,
  datePublished: post.date,
  inLanguage: "en",
  author: { "@id": person },
  publisher: { "@id": person },
  citation: post.sources.map(([, href]) => href),
});

export const blogData = {
  "@type": "Blog",
  "@id": `${site}/blogs#blog`,
  name: "Sinan K’s blog",
  url: `${site}/blogs`,
  author: { "@id": person },
  blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${site}/blogs/${p.slug}`, datePublished: p.date, author: { "@id": person } })),
};
