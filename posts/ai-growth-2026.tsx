import Link from "next/link";
import { Bars, Source } from "../components/PostParts";
import type { Post } from "../lib/posts";

const stanford = "https://hai.stanford.edu/ai-index/2026-ai-index-report";
const register = "https://www.theregister.com/ai-and-ml/2026/08/25/mckinsey-says-enterprise-ai-is-finally-on-the-road-to-roi/5292388";
const diginomica = "https://diginomica.com/were-road-roi-mckinseys-verdict-ai-2026";
const mckinsey = "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai";

export const aiGrowth: Post = {
  slug: "ai-growth-2026",
  title: "AI grew fast in 2026. The returns are taking longer.",
  search: "AI growth in 2026: better agents, slower returns",
  description: "AI agents now finish two in three computer tasks, yet most companies can’t see it in their earnings. What the numbers say, and what I’d do about it.",
  date: "2026-12-29",
  minutes: 4,
  tone: "marigold",
  art: "growth",
  lead: "The best AI agents now finish about two in three test tasks on a real computer, up from roughly one in eight. Yet only 37% of people in McKinsey’s 2026 survey say AI adds anything to their company’s earnings. The gap between those two numbers is the most useful thing to understand about AI right now.",
  sections: [
    {
      id: "capability",
      title: "The tools improved quickly",
      body: (
        <>
          <p>
            An AI agent is a model that takes actions, such as clicking, typing and filling in forms, as well as answering
            questions. Researchers test agents on OSWorld, a set of everyday tasks on a real computer. According
            to <Source href={stanford}>Stanford’s 2026 AI Index</Source>, the best score jumped from 12% to about 66%.
            People score about 72%.
          </p>
          <Bars
            title="Computer tasks finished correctly on OSWorld"
            bars={[
              { label: "Best agent, earlier result", value: 12, before: true },
              { label: "Best agent, latest result", value: 66, shown: "about 66%" },
              { label: "People", value: 72, shown: "about 72%", before: true },
            ]}
            note={<>Source: <Source href={stanford}>Stanford AI Index 2026</Source>, which mostly covers results from 2025.</>}
          />
          <p>
            Coding moved even faster. On SWE-bench Verified, a test built from real software bugs, scores went from 60% to
            near 100% in one year.
          </p>
          <p>
            The progress is uneven, though. The same report notes that a model can win gold at the International
            Mathematical Olympiad while the best model reads an analog clock correctly only about half the time. Being
            brilliant at one task tells you very little about the next one.
          </p>
        </>
      ),
    },
    {
      id: "adoption",
      title: "Almost everyone has started",
      body: (
        <>
          <p>
            Stanford puts organizational adoption at 88%. Generative AI reached 53% of the population within three years,
            faster than the personal computer or the internet did.
          </p>
          <p>
            Going beyond a trial is where companies split. In McKinsey’s survey, 40% of people at companies with more than
            $1 billion in revenue say they are scaling AI agents, up from 27% a year earlier. At smaller companies the
            figure <Source href={diginomica}>stayed flat at 22%</Source>.
          </p>
        </>
      ),
    },
    {
      id: "returns",
      title: "The money is slower to arrive",
      body: (
        <>
          <p>
            McKinsey surveyed 1,719 people for its 2026 report. Most who use AI at work say it makes them more productive.
            Far fewer can find it in the company’s results.
          </p>
          <Bars
            title="From personal gains to company earnings"
            bars={[
              { label: "Say AI makes them more productive", value: 80 },
              { label: "See any effect on company earnings", value: 37 },
              { label: "See a large effect on earnings", value: 6 },
            ]}
            note={
              <>
                The first figure covers people who use AI in their own role. A large effect means at least 5% of earnings and
                an impact they call significant. Source: McKinsey, reported by <Source href={register}>The Register</Source>.
              </>
            }
          />
          <p>
            Cost is part of it. About one in five say running costs have limited how much AI they use. I think the bigger
            reason is simpler: saving one person ten minutes doesn’t change a business unless the work around that person
            changes too.
          </p>
        </>
      ),
    },
    {
      id: "reliability",
      title: "The last third is the hard part",
      body: (
        <>
          <p>
            An agent that finishes two tasks in three also fails one in three. That is fine for a first draft. It is not
            fine for a customer’s booking.
          </p>
          <p>
            This is the problem I’m working on with <Link href="/work/vaaniqa">VaaniQA</Link>, a tool that tests AI voice
            agents, Malayalam first. The failures that matter most can sound perfectly polite: an agent tells the caller
            their booking is confirmed when nothing in the conversation shows that it is. Fluency hides the mistake, so
            you have to check what was done as well as how it sounded.
          </p>
          <p>
            The wider record points the same way. Stanford counted 362 documented AI incidents in 2025, up from 233 the
            year before.
          </p>
        </>
      ),
    },
    {
      id: "small-business",
      title: "What I’d do in a small business",
      body: (
        <>
          <ol>
            <li><strong>Pick one job that repeats.</strong> Answering the same price question every day is a better start than “using AI”.</li>
            <li><strong>Put AI where the work already happens.</strong> For <Link href="/work/minibakes">MiniBakes</Link>, a bakery in Malta, I connected ChatGPT to the admin panel, so the owner can ask for a change in plain words.</li>
            <li><strong>Keep a person in charge of money and promises.</strong> Prices, refunds and bookings should be checked before they reach a customer.</li>
            <li><strong>Measure one thing.</strong> Count the hours or messages before you start, then count again after a month.</li>
          </ol>
          <p>
            Small companies have an advantage here. Changing how the work is done takes a conversation, where a large
            company needs a program.
          </p>
        </>
      ),
    },
    {
      id: "next",
      title: "What I’m watching in 2027",
      body: (
        <>
          <p>
            I’ll be looking at three things: whether agents become dependable enough to work without someone checking every
            step, whether running costs stop limiting use, and whether smaller companies move past that flat 22%.
          </p>
          <p>
            The models will keep getting better. The businesses that benefit will be the ones that chose a real problem
            first.
          </p>
        </>
      ),
    },
  ],
  sources: [
    ["The 2026 AI Index Report, Stanford HAI", stanford],
    ["The state of AI in 2026: On the road to ROI, McKinsey", mckinsey],
    ["McKinsey says enterprise AI is finally “on the road to ROI”, The Register", register],
    ["We’re on the road to ROI: McKinsey’s verdict on AI in 2026, diginomica", diginomica],
  ],
};
