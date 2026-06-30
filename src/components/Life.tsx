import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { LIFE } from "../data";

export default function Life() {
  return (
    <section id="life" className="sec sec--alt">
      <div className="sec__wrap">
        <SectionHead num="04" title="life" scribble="(outside the terminal)" />
        <div className="life">
          {LIFE.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.05}>
              <motion.div
                className="life__card"
                whileHover={{ rotate: -1.2, y: -3, boxShadow: "6px 6px 0 var(--ink)" }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                <span className="life__emoji">{c.emoji}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
