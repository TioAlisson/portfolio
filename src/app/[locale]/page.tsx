
import Contact from "./components/Contact/Contact";
import Hero from "./components/Hero";
import Skills from "./components/Skills/Skills";
import SkillSet from "./components/SkillSet/SkillSet";
import About from "./components/Tabs/About/About";

export default function Home() {
  return (
    <>
      <Hero />
      <Skills />
      <About />
      <SkillSet />
      <Contact />
    </>
  );
}
