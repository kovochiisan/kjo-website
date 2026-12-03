import { FiArrowUpRight, FiArrowDownRight } from "react-icons/fi";
import printSample from "../assets/4.jpg";
import toteSample from "../assets/1.jpg";

export default function Header({ onQuote }) {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="brand-dot" /> PRINTING &amp; ADVERTISING / CEBU CITY</p>
          <h1>Make your<br className="wide-break" /> brand <span>stand out.</span></h1>
          <p className="hero-description">From everyday print materials to custom promotional pieces, KJO Prints &amp; Advertising Solutions helps bring your ideas into the real world.</p>
          <div className="actions">
            <button type="button" className="button button-lime" onClick={() => onQuote()}>Request a quotation <FiArrowUpRight aria-hidden="true" /></button>
            <a className="button button-outline" href="#portfolio">Explore our work <FiArrowDownRight aria-hidden="true" /></a>
          </div>
          <div className="hero-caption"><span className="color-stripe" aria-hidden="true"><i/><i/><i/></span><span>PRINT. DESIGN. ADVERTISE.</span></div>
        </div>
        <div className="hero-media">
          <div className="hero-primary"><img src={printSample} alt="Green and white printed polo shirt from the KJO portfolio" width="896" height="1200" fetchPriority="high" /></div>
          <div className="hero-secondary"><img src={toteSample} alt="Custom printed canvas tote bag from the KJO portfolio" width="896" height="1200" decoding="async" /></div>
          <span className="hero-media-label"><span>01 / 02</span> SELECTED PRINT WORK</span>
        </div>
      </div>
      <div className="wrap hero-bottom"><span>PRINT &amp; ADVERTISING SOLUTIONS</span><a href="#services">Discover our services <FiArrowDownRight aria-hidden="true" /></a></div>
    </section>
  );
}
