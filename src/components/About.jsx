import team from "../assets/Test.jpg";
export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="wrap about-grid">
        <figure className="about-photo"><img src={team} alt="Group photograph from the existing KJO website" loading="lazy" decoding="async" width="1824" height="1368"/><figcaption>KJO / CEBU CITY, PHILIPPINES</figcaption></figure>
        <div className="about-copy"><p className="eyebrow"><span className="section-index">03</span> ABOUT KJO</p><h2>Precision.<br/>Creativity.<br/><span>Personal service.</span></h2><p>Based in Cebu City, KJO Prints &amp; Advertising Solutions brings printing and creative advertising together to help businesses present their brands with care.</p><p>From business cards and banners to promotional materials and custom print projects, we start with what your project needs.</p><a href="#contact" className="button button-dark">Let's discuss your project <span aria-hidden="true">↗</span></a></div>
      </div>
    </section>
  );
}
