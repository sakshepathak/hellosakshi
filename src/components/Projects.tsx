import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { PROJECTS, LINKS } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="sec">
      <SectionHead num="02" title="projects" scribble="(things I made that work)" />

      <div className="projects">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05}>
            <motion.article
              className="project"
              whileHover={{ y: -4, boxShadow: "8px 8px 0 var(--coral)" }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
            >
              <div className="project__top">
                <h3>{p.title}</h3>
                <span className="project__year">{p.kind}</span>
              </div>
              <p className="project__short">{p.short}</p>
              <p className="project__long">{p.long}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <details className="project__more">
                <summary>the messy bits</summary>
                <p><strong>Challenge:</strong> {p.challenge}</p>
                <p><strong>What I learned:</strong> {p.learned}</p>
                <p><strong>Next:</strong> {p.next}</p>
              </details>
              <div className="project__links">
                {p.links.map((l) => (
                  <a key={l.label} href={l.href} className="link-doodle" target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                ))}
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
      <p className="caveat projects__foot">
        more lives on{" "}
        <a href={LINKS.github} className="link-doodle" target="_blank" rel="noreferrer">
          my GitHub
        </a>{" "}
        ↗
      </p>
    </section>
  );
}
