import ResponsiveImage from "./ResponsiveImage";
import { useMotionPreferences, reveal } from "../lib/motion.js";
import { useRef } from "react";
import { motion as Motion, useScroll, useTransform } from "framer-motion";
import team from "../assets/Test.jpg";
export default function About() {
  const ref = useRef(null);
  const { reduced, parallax } = useMotionPreferences();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  return (
    <section ref={ref} id="about" className="section about-section">
      <div className="wrap about-grid">
        <Motion.figure className="about-photo motion-reveal" {...reveal(reduced, 0, 20)}><div className="about-image-frame"><ResponsiveImage as={Motion.img} widths={[640,960,1280]} sizes="(max-width:860px) 92vw, 45vw" style={{ y: parallax ? imageY : 0, scale: parallax ? 1.045 : 1 }} src={team} alt="Group photograph from the existing KJO website" loading="lazy" decoding="async" width="1824" height="1368"/></div><figcaption>KJO / CEBU CITY, PHILIPPINES</figcaption></Motion.figure>
        <Motion.div className="about-copy motion-reveal" {...reveal(reduced, .10, 20)}><p className="eyebrow"><span className="section-index">03</span> ABOUT KJO</p><h2>Precision.<br/>Creativity.<br/><span>Personal service.</span></h2><p>Based in Cebu City, KJO Prints &amp; Advertising Solutions brings printing and creative advertising together to help businesses present their brands with care.</p><p>From business cards and banners to promotional materials and custom print projects, we start with what your project needs.</p><a href="#contact" className="button button-dark">Let's discuss your project <span aria-hidden="true">↗</span></a></Motion.div>
      </div>
    </section>
  );
}
