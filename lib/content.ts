export type Project = {
  id: string;
  name: string;
  summary: string;
  stack: string;
  image: string;
  alt: string;
  /** Leave out href when there is nothing to open yet. */
  link: { label: string; href?: string };
};

// The first five are the hero slabs from left to right, chosen so neighbouring colours mix cleanly.
export const projects: Project[] = [
  {
    id: "minibakes",
    name: "MiniBakes",
    summary: "Online store for a bakery in Malta, with ordering, class bookings and an admin panel to run it all.",
    stack: "Full-stack web, e-commerce",
    image: "/work/minibakes.webp",
    alt: "MiniBakes home page showing a table of decorated cakes",
    link: { label: "Visit site", href: "https://minibakes.shop" },
  },
  {
    id: "aynal",
    name: "Aynal",
    summary: "Community app for a mosque: family records, contributions and announcements.",
    stack: "Flutter, Supabase, PostgreSQL",
    image: "/work/aynal.webp",
    alt: "Aynal landing page reading Your Mosque, Your Community",
    link: { label: "View code", href: "https://github.com/Sinxn-coder/aynal" },
  },
  {
    id: "liblet",
    name: "Liblet",
    summary: "Library management for campuses. Students reserve and renew books, librarians track every copy.",
    stack: "Flutter, Supabase, PostgreSQL",
    image: "/work/liblet.webp",
    alt: "Liblet home page with a digital library card and an active loan",
    link: { label: "Visit site", href: "https://liblet.etriq.online" },
  },
  {
    id: "chatishai",
    name: "Chatish AI",
    summary: "AI customer support platform. A business teaches it what it knows, and it answers customers on their website.",
    stack: "Next.js, TypeScript, Convex, OpenAI, AWS",
    image: "/work/chatishai.webp",
    alt: "Chatish AI home page reading AI support that feels human, beside a chat window",
    link: { label: "Visit site", href: "https://chatishai.com" },
  },
  {
    id: "devdeck",
    name: "DevDeck",
    summary: "Desktop workspace for projects, ports, Git and API requests. In active development.",
    stack: "Tauri, Rust, React, SQLite",
    image: "/work/devdeck.webp",
    alt: "DevDeck overview screen with projects and local runtime panels",
    link: { label: "View code", href: "https://github.com/Sinxn-coder/devdeck" },
  },
  {
    id: "vaaniqa",
    name: "VaaniQA",
    summary: "Tests AI voice agents against real scenarios, Malayalam first, and shows where they go wrong.",
    stack: "TypeScript, React, Express, OpenAI",
    image: "/work/vaaniqa.webp",
    alt: "VaaniQA home page flagging an unverified booking in a transcript",
    link: { label: "View code", href: "https://github.com/Sinxn-coder/VaaniQA" },
  },
  {
    id: "homiepay",
    name: "HomiePay",
    summary: "Mobile app for sharing expenses. Friends and roommates split bills, even item by item, and see who owes whom.",
    stack: "React Native, Supabase",
    image: "/work/homiepay.webp",
    alt: "Three HomiePay previews: a dinner split by item, a group’s expenses and the balances to settle",
    link: { label: "Coming soon" },
  },
];

// The hero has room for five slabs.
export const heroProjects = projects.slice(0, 5);

// Phones show the first three on stage, so lead with the live products.
export const workOrder = ["minibakes", "chatishai", "liblet", "homiepay", "aynal", "vaaniqa", "devdeck"];

export const services = [
  { id: "web", title: "Websites and web apps", text: "From a simple business site to a full product with accounts and a database." },
  { id: "apps", title: "Mobile and desktop apps", text: "One codebase for Android and iOS, plus desktop tools." },
  { id: "software", title: "Business software", text: "Dashboards and management systems that fit how your team works." },
  { id: "store", title: "Online stores", text: "Catalog, ordering and an admin panel you can run yourself." },
  { id: "design", title: "Interface design", text: "User flows and clickable Figma prototypes before any code." },
  { id: "ai", title: "AI and automation", text: "Tools that take repetitive work off your hands." },
] as const;

export const steps = [
  { title: "Talk", text: "Message me on WhatsApp or by email. I ask questions until I understand exactly what you need.", get: "a clear plan and a price" },
  { title: "Design", text: "I design every screen before I write any code, and we change it until it feels right.", get: "screens you can click through" },
  { title: "Build", text: "I build it and keep you in the loop, so you can try it while it’s still easy to change.", get: "a working link to test" },
  { title: "Launch", text: "I put it online and show you how to run it yourself. If something needs fixing, message me directly.", get: "a live product you control" },
];

export const intro =
  "I’m a self-taught developer from Kozhikode. I learned by building real products for real clients, and I still work that way: you tell me the problem, I design and build the answer, and you deal with me directly from start to finish.";

export const timeline = [
  ["2023", "Learned web development and started Etriq with freelance clients."],
  ["2024", "Moved into mobile and cross-platform apps."],
  ["2025", "Began a BCA at Manipal University Jaipur, finishing in 2028."],
  ["Now", "Running Etriq alongside the degree."],
] as const;

// The contact slabs. `phrase` completes "Hi Sinan, I need ...".
export const needs = [
  { label: "Website", phrase: "a website", tone: "minibakes" },
  { label: "App", phrase: "an app", tone: "aynal" },
  { label: "Online store", phrase: "an online store", tone: "liblet" },
  { label: "Business software", phrase: "business software", tone: "chatishai" },
  { label: "AI tool", phrase: "an AI tool", tone: "devdeck" },
] as const;

export const contact = {
  email: "sinan@etriq.online",
  phone: "+91 98461 70136",
  tel: "tel:+919846170136",
  whatsapp: "https://wa.me/919846170136",
  instagram: "https://instagram.com/sinan.avl",
  github: "https://github.com/Sinxn-coder",
};

// Paste each review exactly as the client wrote it, with their permission to publish.
// A card with an empty quote shows as a draft on your computer and is left out of the live site.
export const reviews = [
  { project: "minibakes", quote: "Really happy with how the website turned out. It looks beautiful and matches our brand perfectly.", name: "Megan", role: "Founder, MiniBakes" },
  { project: "chatishai", quote: "Sinan has been instrumental in developing ChatishAI, handling full-stack development, AI integrations, backend architecture, and cloud infrastructure.", name: "Subrata", role: "Founder, Chatish AI" },
  { project: "liblet", quote: "A simple and efficient solution that makes managing our library so much easier.", name: "Fatah Nurani", role: "Manager, Kamaliya Campus" },
  { project: "aynal", quote: "Exactly what we needed to simplify mosque management and organize everything in one place.", name: "Muhammed C", role: "Mosque Committee Member" },
  { project: "vaaniqa", quote: "A thoughtful solution that makes voice AI testing more structured and straightforward.", name: "Shijin", role: "Product User, VaaniQA" },
  { project: "devdeck", quote: "A promising tool with a clean interface and a practical approach to managing development workflows.", name: "Jifri CK", role: "Open-Source User, DevDeck" },
];
