import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { FromBlog } from "../components/FromBlog";
import { Hero } from "../components/Hero";
import { JsonLd } from "../components/JsonLd";
import { Process } from "../components/Process";
import { Questions } from "../components/Questions";
import { Reviews } from "../components/Reviews";
import { Services } from "../components/Services";
import { SiteHeader } from "../components/SiteHeader";
import { Work } from "../components/Work";
import Link from "next/link";
import { questions } from "../lib/questions";
import { homeData, identity, localPage, pageMeta, questionsData } from "../lib/seo";

export const metadata = pageMeta(
  "Web and App Developer in Kozhikode, Kerala | Sinan K",
  "Sinan K builds websites, apps, online stores and AI tools for businesses in Perambra, Kozhikode and across Kerala. See live projects and message him directly.",
  "/",
);

export default function Home() {
  return (
    <>
      <JsonLd graph={[...identity, homeData, questionsData(questions, "/")]} />
      <SiteHeader home />
      <main id="main">
        <Hero />
        <Work />
        <Reviews />
        <Services />
        <Process />
        <About />
        <Questions title="Common questions" items={questions}>
          <p>Running a business nearby? See what I build for <Link href={localPage}>Perambra and Kozhikode</Link>.</p>
        </Questions>
        <FromBlog />
        <Contact />
      </main>
    </>
  );
}
