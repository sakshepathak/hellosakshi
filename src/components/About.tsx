import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="sec">
      <SectionHead num="01" title="about me" scribble="(the real version)" />
      <div className="about">
        <Reveal className="about__col">
          <p className="lead">
            Hi, I'm Sakshi. Curiosity is basically my whole personality. If I don't
            know how something works, it itches until I find out.
          </p>
          <p>
            Reading is the biggest part of me. Books, papers, random 2am articles about
            things I have no business reading about: biology, healthcare, psychology,
            business, ecommerce, whatever. I love connecting ideas across fields that
            aren't supposed to talk to each other. That's where the fun stuff hides.
          </p>
          <p>
            Engineering wasn't a forced choice, it was the natural one. When something
            grabs me, I don't do the bare minimum. I go embarrassingly deep. I like
            understanding <em>why</em> a thing works, not just that it does.
          </p>
          <p>
            I'm not chasing a title. I'm chasing impact, the kind you can point at and
            say "I made that and it actually helped." And I want to keep getting better,
            forever. That part isn't negotiable.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <aside className="about__card">
            <h3 className="caveat">quick facts</h3>
            <ul className="facts">
              <li><b>currently</b> Full-stack intern @ Peakeaze</li>
              <li><b>studying</b> B.Tech CS @ KIIT, '26</li>
              <li><b>obsessed with</b> AI agents + agentic workflows</li>
              <li><b>fuel</b> books, gym, good conversations</li>
              <li><b>ask me about</b> AI, books, or biology</li>
              <li><b>secret weapon</b> going beyond expectations on purpose</li>
            </ul>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
