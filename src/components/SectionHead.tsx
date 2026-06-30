import Reveal from "./Reveal";

export default function SectionHead({
  num,
  title,
  scribble,
}: {
  num: string;
  title: string;
  scribble: string;
}) {
  return (
    <Reveal className="sec__head">
      <span className="sec__num">{num}</span>
      <h2>
        {title} <span className="caveat sec__scribble">{scribble}</span>
      </h2>
    </Reveal>
  );
}
