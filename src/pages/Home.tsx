import SEO from "../components/SEO";

import Hero from "../sections/Hero";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Projects from "../sections/Projects";
// import Certifications from "../sections/Certifications";
import Contact from "../sections/Contact";

export default function Home() {
  return (
    <>
      <SEO
        title="Alvantrino Zeva | Developer Portfolio"
        description="Explore my portfolio, development projects, technical skills, and journey in technology."
      />
      <Hero />
      <About />
      <Skills />
      <Projects />
      {/* <Certifications /> */}
      <Contact />
    </>
  );
}
