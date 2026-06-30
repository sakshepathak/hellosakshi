import { motion } from "framer-motion";
import Magnetic from "./Magnetic";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const rise = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section id="home" className="hero">
      <motion.div variants={container} initial="hidden" animate="show">
        <motion.p className="kicker" variants={rise}>
          📍 Bangalore → wherever the interesting problems are
        </motion.p>

        <motion.h1 className="hero__name" variants={rise}>
          <span className="word">Sakshi</span>{" "}
          <span className="word ink">Pathak</span>
          <svg className="doodle-underline" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d="M3,14 C70,4 140,18 297,7"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.7, ease: "easeInOut" }}
            />
          </svg>
        </motion.h1>

        <motion.p className="hero__tag" variants={rise}>
          I'm the person who reads the back of the shampoo bottle because I got
          curious about what's actually in it. I build backends, mess with AI agents,
          and want to know <em>everything about everything</em>.
        </motion.p>

        <motion.div className="hero__cta" variants={rise}>
          <Magnetic>
            <a href="#projects" className="btn btn--ink">see what I've built →</a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className="btn btn--ghost">say hi</a>
          </Magnetic>
        </motion.div>

        <motion.p className="hero__note caveat" variants={rise}>
          psst, there's a tiny me in the corner. go on, ask her anything ↘
        </motion.p>
      </motion.div>

      <motion.div
        className="hero__scroll caveat"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        scroll, I won't bite ↓
      </motion.div>
    </section>
  );
}
