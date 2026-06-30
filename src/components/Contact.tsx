import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { LINKS } from "../data";

/* ── tiny inline icons ── */
const Mail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="M3 6l9 6 9-6" />
  </svg>
);
const Phone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 3h3l2 5-2.5 1.5a12 12 0 0 0 5 5L17 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />
  </svg>
);
const GitHub = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.22.7.83.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z" />
  </svg>
);
const LinkedIn = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
);
const Medium = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M2.37 6.92a.9.9 0 0 0-.29-.75L.13 3.81v-.27h6.07l4.69 10.29 4.12-10.29H21v.27l-1.67 1.6a.49.49 0 0 0-.18.47v11.78a.49.49 0 0 0 .18.47l1.63 1.6v.27h-8.2v-.27l1.69-1.64c.17-.17.17-.22.17-.47V7.41l-4.7 11.93h-.63L3.4 7.41v8c-.05.33.06.66.29.9l2.2 2.66v.27H0v-.27l2.2-2.66c.23-.24.33-.57.27-.9z" />
  </svg>
);

interface Card {
  label: string;
  value: string;
  href: string;
  icon: JSX.Element;
}

const CARDS: Card[] = [
  { label: "email", value: LINKS.email, href: `mailto:${LINKS.email}`, icon: <Mail /> },
  { label: "phone", value: "+91 88243 77227", href: `tel:+91${LINKS.phone}`, icon: <Phone /> },
  { label: "github", value: "github.com/sakshepathak", href: LINKS.github, icon: <GitHub /> },
  { label: "linkedin", value: "in/sakshi-pathak", href: LINKS.linkedin, icon: <LinkedIn /> },
  { label: "medium", value: "medium.com/@sakshepathak", href: LINKS.blog, icon: <Medium /> },
];

export default function Contact() {
  return (
    <section id="contact" className="sec contact">
      <SectionHead num="07" title="contact" scribble="(let's talk)" />

      <Reveal className="contact__top">
        <h3 className="contact__big">
          Building something interesting?
          <br />
          Want to know me? <span className="ink">Reach out.</span>
        </h3>
        <p className="caveat contact__hint">
          I reply fastest to things that actually matter, so make it interesting.
        </p>
      </Reveal>

      <div className="contact__cards">
        {CARDS.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.04}>
            <motion.a
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="contact-card"
              whileHover={{ y: -3 }}
            >
              <span className="contact-card__ico">{c.icon}</span>
              <span className="contact-card__txt">
                <span className="contact-card__label">{c.label}</span>
                <span className="contact-card__val">{c.value}</span>
              </span>
              <span className="contact-card__arrow">↗</span>
            </motion.a>
          </Reveal>
        ))}
      </div>

      <Reveal className="contact__foot">
        <Magnetic>
          <a href={LINKS.resume} className="btn btn--ink" download="Sakshi-Pathak-Resume.pdf">
            📄 grab my resume (PDF)
          </a>
        </Magnetic>
        <span className="caveat">or just yell at my bot ↘</span>
      </Reveal>
    </section>
  );
}
