import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { TOOLBOX } from "../data";

export default function Toolbox() {
  return (
    <section id="toolbox" className="sec">
      <SectionHead num="05" title="toolbox" scribble="(stuff I reach for)" />
      <div className="toolbox">
        {TOOLBOX.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.05}>
            <div className="tool-group">
              <h3>{g.group}</h3>
              <div className="chips">
                {g.items.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
