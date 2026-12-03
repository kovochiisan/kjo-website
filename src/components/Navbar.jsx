import ResponsiveImage from "./ResponsiveImage";
import { useMotionPreferences, ease, press } from "../lib/motion.js";
import { motion as Motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/Logo.jpg";

const links = [
  ["home", "Home"], ["services", "Services"], ["portfolio", "Our work"], ["about", "About"], ["contact", "Contact"],
];

export default function Navbar({ onQuote }) {
  const { reduced } = useMotionPreferences();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = "home";
      for (const [id] of links) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= Math.min(180, window.innerHeight * .3)) current = id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = "contact";
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const close = event => {
      if (event.key === "Escape" && toggle.current?.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.current.focus();
      }
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("keydown", close);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <header className="site-header">
      <Motion.div className="wrap nav-inner motion-reveal" initial={reduced ? false : { opacity: 0.75 }} animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : 0.45, ease }}>
        <a href="#home" className="brand" aria-label="KJO Prints and Advertising Solutions — Home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><ResponsiveImage src={logo} widths={[160,320]} sizes="76px" decoding="async" alt="" width="1600" height="1600" /></span>
          <span className="brand-text"><strong>KJO Prints</strong><small>&amp; Advertising Solutions</small></span>
        </a>
        <nav aria-label="Main navigation" className={open ? "nav-links is-open" : "nav-links"} id="site-navigation">
          {links.map(([id,label]) => <a key={id} href={"#" + id} onClick={() => setOpen(false)} aria-current={active === id ? "location" : undefined}>{label}{active === id && <Motion.span aria-hidden="true" className="nav-active-line" layoutId={reduced ? undefined : "kjo-nav-active"} transition={{ duration: reduced ? 0 : 0.35, ease }} />}</a>)}
          <button className="button button-dark mobile-quote" type="button" onClick={() => { setOpen(false); onQuote(); }}>Request a quote <FiArrowUpRight aria-hidden="true" /></button>
        </nav>
        <Motion.button {...press(reduced)} className="button button-dark desktop-quote" type="button" onClick={() => onQuote()}>Request a quote <FiArrowUpRight aria-hidden="true" /></Motion.button>
        <button ref={toggle} className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(v => !v)}>{open ? <FiX /> : <FiMenu />}</button>
      </Motion.div>
    </header>
  );
}
