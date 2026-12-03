import { FiArrowUpRight } from "react-icons/fi";
import logo from "../assets/Logo.jpg";
export default function Footer() {
  return <footer className="site-footer"><div className="wrap footer-top">
    <a className="brand" href="#home"><span className="brand-mark"><img src={logo} alt="" width="1600" height="1600"/></span><span className="brand-text"><strong>KJO Prints</strong><small>&amp; Advertising Solutions</small></span></a>
    <nav aria-label="Footer navigation"><a href="#services">Services</a><a href="#portfolio">Our work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
    <a className="text-link" href="https://www.facebook.com/kjoprintsandadvertisingsolutions" target="_blank" rel="noopener noreferrer">Facebook <FiArrowUpRight aria-hidden="true"/></a>
    </div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} KJO Prints &amp; Advertising Solutions.</span><span>Website frontend prototype</span></div></footer>;
}
