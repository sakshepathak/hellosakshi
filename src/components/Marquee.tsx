import { motion } from "framer-motion";
import { MARQUEE } from "../data";

/** Infinite horizontal marquee of one-word descriptors. */
export default function Marquee() {
  const Row = () => (
    <div className="marquee__row" aria-hidden="true">
      {MARQUEE.map((w, i) => (
        <span key={i}>
          {w} <em>✦</em>
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee">
      <motion.div
        style={{ display: "flex" }}
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <Row />
        <Row />
      </motion.div>
    </div>
  );
}
