import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { Hero } from "../components/Hero";
import { Services } from "../components/Services";
import { Work } from "../components/Work";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="site-name" href="#main">Sinan K</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <About />
        <Contact />
      </main>
    </>
  );
}
