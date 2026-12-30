export type Shot = { image: string; alt: string; title: string; text: string; size?: [number, number] };

export type Case = {
  /** Page title in search results: the name, then what people would search for. */
  search: string;
  client: string;
  status: string;
  brief: string;
  answer: string;
  highlight?: { title: string; text: string; ask: string; reply: string };
  /** A bill visitors can split themselves, right on the page. */
  split?: { title: string; text: string };
  /** The app’s screens, shown as phones, when there is no website to put in a browser window. */
  phones?: string[];
  shots: Shot[];
  also: string[];
  now: string;
  /** Show the client's review from lib/content.ts on this page. */
  review?: boolean;
};

// Only confirmed facts belong here: visitors read these pages as a record of real work.
export const cases: Record<string, Case> = {
  minibakes: {
    search: "MiniBakes, a bakery website with online ordering",
    client: "Mini Bakes, a bakery in Żebbuġ, Malta",
    status: "Live",
    brief:
      "Mini Bakes makes celebration cakes to order and runs cupcake decorating classes. Customers got in touch through Instagram and WhatsApp, so every size, flavour and price had to be explained in messages.",
    answer:
      "I built a website where customers see it all for themselves and send a complete order, with an admin panel behind it so the bakery can run everything without a developer.",
    highlight: {
      title: "Run the shop by chatting",
      text: "The admin panel connects to ChatGPT. Instead of hunting through screens, the owner can type what they want in plain words and have it done.",
      ask: "Change the 6 inch round cake to €48",
      reply: "Done. The new price is on the menu.",
    },
    shots: [
      {
        image: "/work/minibakes-menu.webp",
        alt: "MiniBakes menu with decorated cakes, sizes, prices and Add to Order buttons",
        title: "A menu that answers the questions",
        text: "Seven categories, from cakes to brownies. Every item shows how many it serves, the flavours and the price, and goes straight into the order.",
      },
      {
        image: "/work/minibakes-classes.webp",
        alt: "MiniBakes class calendar with booked and available dates",
        title: "Class dates at a glance",
        text: "Visitors see which days are free and request a decorating class for their home, venue or event.",
      },
      {
        image: "/work/minibakes-phone.webp",
        alt: "MiniBakes menu on a phone with search, categories and two cakes",
        title: "Made for phones",
        text: "Search, categories and ordering all fit a small screen, with WhatsApp one tap away.",
        size: [390, 800],
      },
    ],
    also: [
      "Order list for viewing and managing every order",
      "Products, prices, photos and descriptions the owner can edit",
      "Cake customization options",
      "Website content managed from the same panel",
    ],
    now: "The site is live. Customers can browse, choose their options and order in one place instead of relying only on direct messages.",
    review: true,
  },
  chatishai: {
    search: "Chatish AI, an AI customer support platform",
    client: "Chatish AI, a customer support platform for businesses",
    status: "Live",
    brief:
      "Support teams answer the same questions all day. A general chatbot can reply quickly, but it doesn’t know the business, and customers get stuck when it can’t help.",
    answer:
      "I built the whole platform: the dashboard, the AI that answers from a company’s own content, the backend, the billing, and the cloud setup it runs on.",
    highlight: {
      title: "Answers from what the business knows",
      text: "Before it replies, the AI searches the company’s own pages, documents and FAQs for the right passage. The answer comes from there, and appears as it’s being written.",
      ask: "What’s your refund policy on annual plans?",
      reply: "We offer a prorated refund if you cancel within the first 30 days.",
    },
    shots: [
      {
        image: "/work/chatishai-inbox.webp",
        alt: "Chatish AI inbox with a customer waiting for a person after an AI reply",
        title: "The AI steps aside for a person",
        text: "When a question needs a human, the conversation moves to the team’s inbox with everything said so far.",
      },
      {
        image: "/work/chatishai-knowledge.webp",
        alt: "Chatish AI knowledge sources with a synced website and an uploaded policy document",
        title: "Teach it once",
        text: "Point it at a website, upload documents or add FAQs. It keeps them in sync and learns from all of them.",
        size: [1280, 508],
      },
      {
        image: "/work/chatishai-widget.webp",
        alt: "Chatish AI chat widget on a website, next to the code that installs it",
        title: "On any website in one snippet",
        text: "Businesses paste a few lines of code, and the chat appears on their own site.",
        size: [1280, 592],
      },
    ],
    also: [
      "A separate, private workspace for each business",
      "Protection against messages that try to trick the AI",
      "Subscriptions and plan limits, with payments through Paddle",
      "A Shopify integration for online stores",
      "Conversation memory, so customers don’t repeat themselves",
      "Hosting on AWS, with automatic releases",
    ],
    now: "The platform is live at chatishai.com. The screens here come from its website and show sample data. The code is private.",
    review: true,
  },
  liblet: {
    search: "Liblet, a campus library management system",
    client: "Kamaliya Campus Central Library",
    status: "In use, new version in development",
    brief:
      "The campus library was run by hand. Students couldn’t tell whether a book was on the shelf without going to look, and librarians had to keep track of every copy themselves.",
    answer:
      "I built one system for both sides of the desk: an app where students find, reserve and renew books, and a desktop app where librarians issue, return and check every copy.",
    shots: [
      {
        image: "/work/liblet-search.webp",
        alt: "Liblet catalogue showing one book on the shelf and one that can be reserved",
        title: "Know before you walk over",
        text: "Search shows which copies are on the shelf and where. If they’re all out, one tap joins the waiting list.",
      },
      {
        image: "/work/liblet-card.webp",
        alt: "Liblet digital library card with a QR code",
        title: "The library card is on your phone",
        text: "Each member carries a digital ID with a QR code. The librarian scans it to lend a book.",
      },
      {
        image: "/work/liblet-desk.webp",
        alt: "Liblet librarian screen with a scan field and a log of issued and returned books",
        title: "A calmer front desk",
        text: "Librarians scan a barcode to issue or return a book, and every action is logged.",
      },
    ],
    also: [
      "Pickup timers that only count down while the library is open",
      "Separate borrowing limits for students and teachers",
      "Printable clearance slips for graduating students",
      "Accounts created by librarians, with no public sign-up",
    ],
    now: "An earlier version is in use on campus. I’m building an improved one from the feedback. The screens here come from the product demo.",
    review: true,
  },
  homiepay: {
    search: "HomiePay, a bill splitting app for friends",
    client: "My own product, for friends, roommates and families",
    status: "Coming soon",
    brief:
      "Sharing costs is simple until someone has to do the maths. One person paid for the hotel, another for dinner, two people skipped dessert, and a week later nobody is sure who owes what.",
    answer:
      "I built a mobile app in React Native that keeps the whole group’s spending in one place. Everyone adds what they paid, and it works out what each person owes or is owed.",
    split: {
      title: "Go on, split the bill",
      text: "Tap who had what and watch each share change. HomiePay does this with real bills, so nobody pays for a dessert they didn’t eat.",
    },
    phones: ["/work/homiepay-items.webp", "/work/homiepay-group.webp", "/work/homiepay-settle.webp"],
    shots: [
      {
        image: "/work/homiepay-join.webp",
        alt: "HomiePay preview showing a group code and the three people who joined",
        title: "One code and everyone’s in",
        text: "Start a group for a trip, a flat or a family, then share its code. Friends enter it to join.",
        size: [520, 1066],
      },
      {
        image: "/work/homiepay-owes.webp",
        alt: "HomiePay preview: Anu owes you 1,630 rupees and Rahul owes you 1,690 rupees",
        title: "It does the maths",
        text: "Every expense updates the balances, so each person can see exactly what they owe or are owed.",
        size: [1280, 560],
      },
      {
        image: "/work/homiepay-offline.webp",
        alt: "HomiePay preview working offline, with one expense waiting to sync",
        title: "No signal, no problem",
        text: "Add an expense anywhere. It’s kept on the phone and syncs to the cloud once you’re back online.",
        size: [520, 1066],
      },
    ],
    also: [
      "Groups for trips, homes, families and friends",
      "Bills split between everyone or item by item",
      "Payments tracked until everyone is settled",
      "Balances the whole group can see",
      "Cloud sync through Supabase",
    ],
    now: "HomiePay is coming soon. The screens here are previews I drew to show how it works, with made-up names and amounts, so the finished app may look different.",
  },
  aynal: {
    search: "Aynal, a mosque management app",
    client: "A mosque community in Kerala",
    status: "In development",
    brief:
      "A mosque looks after much more than prayer times: family records, monthly contributions, special collections and announcements. General prayer apps don’t cover any of that for one particular community.",
    answer:
      "I designed a private app around the way a mosque works. Each family has its own account, and the committee manages records, money and notices from the admin side.",
    shots: [
      {
        image: "/work/aynal-features.webp",
        alt: "Aynal features: local prayer timings, notice board, dues and fundraising, qibla and tasbeeh",
        title: "The daily things in one place",
        text: "Jama’at times set by the mosque’s own committee, a notice board, dues and fundraising, plus a qibla compass and tasbeeh counter.",
        size: [1280, 600],
      },
    ],
    also: [
      "Family accounts with their own profile and records",
      "Monthly contributions and special collections",
      "Announcements from the committee",
      "Database rules that control who can read each record",
      "Invite codes, so only the community can join",
    ],
    now: "Several core parts are built and tested, and work continues.",
  },
  vaaniqa: {
    search: "VaaniQA, testing for Malayalam AI voice agents",
    client: "My own product, for teams building voice agents",
    status: "Working prototype",
    brief:
      "An AI voice agent can sound fluent and still be wrong, like confirming an appointment before checking that the slot is free. It’s even harder to catch in Malayalam, where people mix in English as they speak.",
    answer:
      "I built a workspace that reads a conversation, compares it with the rules the agent should follow, and points to the exact line where it went wrong.",
    shots: [
      {
        image: "/work/vaaniqa-lab.webp",
        alt: "VaaniQA Test Lab with a Malayalam conversation and the behaviour expected",
        title: "Say what should have happened",
        text: "Paste a conversation or transcribe a recording, then describe how the agent was supposed to respond.",
      },
      {
        image: "/work/vaaniqa-result.webp",
        alt: "VaaniQA demo result scoring language and context with evidence for each",
        title: "Scores that show their evidence",
        text: "Language and context are judged separately, each with its reasons. If something can’t be judged, it says so. This is the built-in demo result.",
      },
    ],
    also: [
      "Test scenarios generated from the agent’s own rules",
      "Suggested rewording for unnatural replies",
      "Review by a native speaker, kept apart from the AI’s score",
      "A dataset that records where each conversation came from",
    ],
    now: "The prototype works and the code is public. Connecting it directly to live voice platforms comes next.",
  },
  devdeck: {
    search: "DevDeck, a desktop workspace for developers",
    client: "My own product, for developers",
    status: "In development",
    brief:
      "Working on a few projects at once means jumping between a terminal, a Git client, an API tester and a pile of config files just to see what’s going on.",
    answer:
      "I’m building one desktop app that keeps those tools together, project by project. It stores its data on your computer, not in the cloud.",
    shots: [
      {
        image: "/work/devdeck-api.webp",
        alt: "DevDeck API workspace with a request address, query parameters and headers",
        title: "Test an API without switching apps",
        text: "Build a request with its parameters, headers and body, then read the formatted reply.",
      },
      {
        image: "/work/devdeck-env.webp",
        alt: "DevDeck environment check with a project selector",
        title: "Check settings, keep secrets hidden",
        text: "It finds missing environment variables by name and never shows their values.",
      },
    ],
    also: [
      "See which ports your projects are using",
      "Read-only Git status for each project",
      "Command history with secrets left out",
      "A native app built with Tauri and Rust",
    ],
    now: "It’s in active development and there’s no release date yet. The code is public.",
  },
};
