import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { TIMELINE } from "../data";

export default function Timeline() {
  return (
    <section id="timeline" className="sec">
      <SectionHead num="03" title="timeline" scribble="(how I got here)" />
      <div className="timeline">
        {TIMELINE.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.06}>
            <div className="tl-item">
              <div className="tl-dot" />
              <div className="tl-body">
                <span className="tl-when">{t.when}</span>
                <h3>{t.title}</h3>
                {t.where && <p className="tl-where">{t.where}</p>}
                {t.body && <p>{t.body}</p>}
                {t.bullets && (
                  <ul className="tl-list">
                    {t.bullets.map((b) => (
                      <li key={b} dangerouslySetInnerHTML={{ __html: bold(b) }} />
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// bold the numbers/standout phrases written between * *
function bold(s: string) {
  return s
    .replace(/3,000\+ people/, "<strong>3,000+ people</strong>")
    .replace(/700\+ engagement/, "<strong>700+ engagement</strong>")
    .replace(/top 50 teams nationwide/, "<strong>top 50 teams nationwide</strong>")
    .replace(/6\+ competitive debates/, "<strong>6+ competitive debates</strong>");
}
