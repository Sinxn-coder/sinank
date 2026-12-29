/** `art` names a drawing in components/QuestionArt.tsx. */
export type Question = { ask: string; answer: string; art: string };

// Search and AI tools quote these word for word, so each answer has to be true and make sense alone.
export const questions: Question[] = [
  {
    ask: "What can you build for my business?",
    art: "build",
    answer: "I build websites, online stores, Android and iOS apps, desktop apps, business software and AI tools. You can start with a simple website and add more as you grow.",
  },
  {
    ask: "Which places do you work in?",
    art: "places",
    answer: "I work with businesses in Perambra, across Kozhikode and all over Kerala. I also take projects online from anywhere: MiniBakes, one of my live projects, is a bakery in Malta.",
  },
  {
    ask: "How much does a website or app cost?",
    art: "cost",
    answer: "It depends on what it has to do. A simple business website costs less than an online store, and an app costs more than both. Tell me what you need and I’ll give you a clear price before any work starts.",
  },
  {
    ask: "How long does it take?",
    art: "time",
    answer: "That depends on the size of the project. I’ll tell you how long yours should take when I send the plan and price, and you can try working versions along the way.",
  },
  {
    ask: "Can I update the website myself?",
    art: "edit",
    answer: "Yes. I can build an admin panel into your website and show you how to use it. The owner of MiniBakes manages orders, products, prices and photos this way, without a developer.",
  },
  {
    ask: "Will my business show up on Google?",
    art: "search",
    answer: "I build websites that load fast and tell Google clearly what you do and where you do it. That gives you a strong start, but nobody can honestly promise the first position.",
  },
];

export const localQuestions: Question[] = [
  {
    ask: "I only have an Instagram page. Do I need a website?",
    art: "social",
    answer: "Instagram is good for being noticed, but customers still have to message you for prices and timings. A website answers those questions for you, can take orders, and can show up when someone searches on Google.",
  },
  {
    ask: "Can we talk in Malayalam?",
    art: "talk",
    answer: "Yes. You can message or call me in Malayalam or English.",
  },
  {
    ask: "Do you work with small shops and new businesses?",
    art: "shop",
    answer: "Yes. Small projects are welcome, and you deal with me directly from the first message to the launch.",
  },
  {
    ask: "How do I start?",
    art: "start",
    answer: "Send me a WhatsApp message saying what your business does and what you want people to be able to do on your website or app. I’ll ask a few questions, then send you a plan and a price.",
  },
];
