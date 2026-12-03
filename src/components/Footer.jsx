import ResponsiveImage from "./ResponsiveImage";
import { useMotionPreferences, reveal } from "../lib/motion.js";
import { motion as Motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import logo from "../assets/Logo.jpg";
export default function Footer() {
  const { reduced } = useMotionPreferences();
  return <footer className="site-footer"><Motion.div className="wrap footer-top motion-reveal" {...reveal(reduced, 0, 12)}>
    <a className="brand" href="#home"><span className="brand-mark"><ResponsiveImage src={logo} widths={[160,320]} sizes="76px" decoding="async" loading="lazy" alt="" width="1600" height="1600"/></span><span className="brand-text"><strong>KJO Prints</strong><small>&amp; Advertising Solutions</small></span></a>
    <nav aria-label="Footer navigation"><a href="#services">Services</a><a href="#portfolio">Our work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
    <a className="text-link" href="https://www.facebook.com/kjoprintsandadvertisingsolutions" target="_blank" rel="noopener noreferrer">Facebook <FiArrowUpRight aria-hidden="true"/></a>
    </Motion.div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} KJO Prints &amp; Advertising Solutions.</span><span>Website frontend prototype</span></div></footer>;
}
