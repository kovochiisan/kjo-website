import ResponsiveImage from "./ResponsiveImage";
import { useMotionPreferences, entrance, press } from "../lib/motion.js";
import { useRef } from "react";
import { motion as Motion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight, FiArrowDownRight } from "react-icons/fi";
import printSample from "../assets/4.jpg";
import toteSample from "../assets/1.jpg";

export default function Header({ onQuote }) {
  const ref = useRef(null);
  const { reduced, parallax } = useMotionPreferences();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const primaryY = useTransform(scrollYProgress, [0, 1], [0, -26]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  return (
    <section ref={ref} id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <Motion.p className="eyebrow motion-reveal" {...entrance(reduced, .06, 12)}><span className="brand-dot" /> PRINTING &amp; ADVERTISING / CEBU CITY</Motion.p>
          <Motion.h1 className="motion-reveal" {...entrance(reduced, .14, 24)}>Make your<br className="wide-break" /> brand <span>stand out.</span></Motion.h1>
          <Motion.p className="hero-description motion-reveal" {...entrance(reduced, .22, 18)}>From everyday print materials to custom promotional pieces, KJO Prints &amp; Advertising Solutions helps bring your ideas into the real world.</Motion.p>
          <Motion.div className="actions motion-reveal" {...entrance(reduced, .30, 14)}>
            <Motion.button {...press(reduced)} type="button" className="button button-lime" onClick={() => onQuote()}>Request a quotation <FiArrowUpRight aria-hidden="true" /></Motion.button>
            <Motion.a {...press(reduced)} className="button button-outline" href="#portfolio">Explore our work <FiArrowDownRight aria-hidden="true" /></Motion.a>
          </Motion.div>
          <Motion.div className="hero-caption motion-reveal" {...entrance(reduced, .38, 10)}><span className="color-stripe" aria-hidden="true"><i/><i/><i/></span><span>PRINT. DESIGN. ADVERTISE.</span></Motion.div>
        </div>
        <Motion.div className="hero-media motion-reveal" {...entrance(reduced, .16, 20)}>
          <Motion.div className="hero-primary" style={{ y: parallax ? primaryY : 0 }}><ResponsiveImage src={printSample} widths={[320,640,960]} sizes="(max-width:480px) 55vw, (max-width:860px) 50vw, 27vw" alt="Green and white printed polo shirt from the KJO portfolio" width="896" height="1200" fetchPriority="high" decoding="async" /></Motion.div>
          <Motion.div className="hero-secondary" style={{ y: parallax ? secondaryY : 0 }}><ResponsiveImage src={toteSample} widths={[320,640]} sizes="(max-width:480px) 36vw, (max-width:860px) 35vw, 18vw" alt="Custom printed canvas tote bag from the KJO portfolio" width="896" height="1200" decoding="async" /></Motion.div>
          <span className="hero-media-label"><span>01 / 02</span> SELECTED PRINT WORK</span>
        </Motion.div>
      </div>
      <div className="wrap hero-bottom"><span>PRINT &amp; ADVERTISING SOLUTIONS</span><a href="#services">Discover our services <FiArrowDownRight aria-hidden="true" /></a></div>
    </section>
  );
}
