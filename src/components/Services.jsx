import { useMotionPreferences, reveal, ease } from "../lib/motion.js";
import { motion as Motion } from "framer-motion";
import { useState } from "react";
import { FiArrowUpRight, FiSearch, FiPrinter, FiFileText, FiFlag, FiLayers, FiPenTool, FiTarget, FiPackage, FiCalendar } from "react-icons/fi";
import { groups, filterServices, services } from "../data/services.js";
const icons = { printing: FiPrinter, "marketing-print": FiFileText, signage: FiFlag, custom: FiLayers, design: FiPenTool, branding: FiTarget, packaging: FiPackage, events: FiCalendar };

export default function Services({ onQuote }) {
  const { reduced } = useMotionPreferences();
  const [group, setGroup] = useState("all");
  const [query, setQuery] = useState("");
  const results = filterServices(group, query);
  return (
    <section id="services" className="section">
      <div className="wrap">
        <Motion.div className="section-heading motion-reveal" {...reveal(reduced)}>
          <div><p className="eyebrow"><span className="section-index">01</span> WHAT WE DO</p><h2>Print with purpose.</h2></div>
          <p>Explore our printing, advertising and design services. Tell us what you need and prepare a request tailored to your project.</p>
        </Motion.div>
        <Motion.div className="catalog-toolbar motion-reveal" {...reveal(reduced, .06, 12)}>
          <div className="filters" role="group" aria-label="Filter services">
            {groups.map(item => <button key={item.id} type="button" aria-pressed={group === item.id} onClick={() => setGroup(item.id)}>{item.label}</button>)}
          </div>
          <label className="search-field"><FiSearch aria-hidden="true"/><input type="search" aria-label="Search services" placeholder="Find a service" value={query} onChange={e => setQuery(e.target.value)} /></label>
        </Motion.div>
        <p className="results-count" role="status">{results.length} of {services.length} services</p>
        <div className="service-grid">
          {results.map((item,index) => {
            const Icon = icons[item.id] || FiLayers;
            return <Motion.article className="service-card motion-reveal" key={item.id} layout={reduced ? false : "position"} {...reveal(reduced, Math.min(index,3)*.055, 14)} transition={{ duration: reduced ? 0 : .55, delay: reduced ? 0 : Math.min(index,3)*.055, ease, layout: { duration: reduced ? 0 : .3, ease, delay: 0 } }}>
              <div className="service-card-top"><Icon aria-hidden="true" /><span>{String(services.indexOf(item)+1).padStart(2,"0")}</span></div>
              <h3>{item.title}</h3><p>{item.description}</p>
              <button type="button" className="text-link" onClick={() => onQuote(item.id)}>Request quote <FiArrowUpRight aria-hidden="true"/></button>
            </Motion.article>;
          })}
        </div>
        {!results.length && <div className="empty-state"><p>No services match your search.</p><button type="button" className="button button-outline" onClick={() => {setQuery("");setGroup("all");}}>Clear filters</button></div>}
      </div>
    </section>
  );
}
