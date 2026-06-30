import { motion, useScroll, useSpring } from "framer-motion";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Life from "./components/Life";
import Toolbox from "./components/Toolbox";
import Writing from "./components/Writing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Bot from "./components/Bot";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <motion.div className="progress" style={{ scaleX }} />
      <Cursor />

      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Timeline />
        <Life />
        <Toolbox />
        <Writing />
        <Contact />
        <Footer />
      </main>

      <Bot />
    </>
  );
}
