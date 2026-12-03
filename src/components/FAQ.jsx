import { motion as Motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import { useMotionPreferences, reveal } from "../lib/motion.js";
import { faqs } from "../data/serviceDetails.js";
export default function FAQ() {
  const { reduced }=useMotionPreferences();
  return <section id="faq" className="section faq-section"><div className="wrap faq-grid">
    <Motion.div className="motion-reveal" {...reveal(reduced)}><p className="eyebrow"><span className="section-index">04</span> QUESTIONS &amp; ANSWERS</p><h2>Before you print.</h2><p className="faq-intro">Helpful information for preparing a project request.</p><a className="text-link" href="#contact">Have another question? Contact KJO ↗</a></Motion.div>
    <Motion.div className="faq-list motion-reveal" {...reveal(reduced,.08)}>{faqs.map(item=><details key={item.q}><summary>{item.q}<FiPlus aria-hidden="true"/></summary><p>{item.a}</p></details>)}</Motion.div>
  </div></section>;
}
