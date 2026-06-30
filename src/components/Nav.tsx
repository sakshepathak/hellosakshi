import { useEffect, useState } from "react";
import { NAV } from "../data";

export default function Nav() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header className={`nav${stuck ? " is-stuck" : ""}`}>
      <a href="#home" className="nav__logo">
        sakshi<span>.</span>
      </a>
      <nav className={`nav__links${open ? " is-open" : ""}`} onClick={() => setOpen(false)}>
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} className={active === n.id ? "is-active" : ""}>
            {n.label}
          </a>
        ))}
      </nav>
      <button className="nav__burger" aria-label="menu" onClick={() => setOpen((o) => !o)}>
        <span /><span /><span />
      </button>
    </header>
  );
}
