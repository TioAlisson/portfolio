
import Hero from "./components/Hero";
import Projects from "./components/FeaturedSection/Projects";
import Skills from "./components/Skills/Skills";
import About from "./components/Tabs/About/About";
import SkillSet from "./components/SkillSet/SkillSet";
import Contact from "./components/Contact/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Skills />
      <About />
      <SkillSet />
      <Contact />
    </>
  );
}
