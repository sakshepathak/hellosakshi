import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { WRITING, LINKS } from "../data";

export default function Writing() {
  return (
    <section id="writing" className="sec sec--alt">
      <div className="sec__wrap">
        <SectionHead num="06" title="writing" scribble="(thinking out loud)" />
        <Reveal>
          <p className="blogs__intro">
            I write to figure out what I actually think, mostly on{" "}
            <a href={LINKS.blog} className="link-doodle" target="_blank" rel="noreferrer">
              Medium
            </a>
            . A few I'm fond of:
          </p>
        </Reveal>
        <div className="blogs">
          {WRITING.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.05}>
              <motion.a
                href={b.href}
                target="_blank"
                rel="noreferrer"
                className="blog"
                whileHover={{ y: -4, boxShadow: "6px 6px 0 var(--coral)" }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
              >
                <span className="blog__tag">{b.tag}</span>
                <h3>{b.title}</h3>
                <p>{b.blurb}</p>
                <span className="blog__read caveat">read →</span>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
