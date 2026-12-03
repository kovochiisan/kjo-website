import { useMotionPreferences, reveal, ease } from "../lib/motion.js";
import { motion as Motion } from "framer-motion";
import { useRef, useState } from "react";
import { serviceDetails } from "../data/serviceDetails.js";
import { FiX } from "react-icons/fi";
import { FiArrowUpRight, FiSearch, FiPrinter, FiFileText, FiFlag, FiLayers, FiPenTool, FiTarget, FiPackage, FiCalendar } from "react-icons/fi";
import { groups, filterServices, services } from "../data/services.js";
const icons = { printing: FiPrinter, "marketing-print": FiFileText, signage: FiFlag, custom: FiLayers, design: FiPenTool, branding: FiTarget, packaging: FiPackage, events: FiCalendar };

export default function Services({ onQuote, descriptions }) {
  const { reduced } = useMotionPreferences();
  const [group, setGroup] = useState("all");
  const [query, setQuery] = useState("");
  const catalog=services.map(service=>({...service,description:descriptions?.[service.id]||service.description}));
  const results = filterServices(group, query, catalog);
  const [detail,setDetail] = useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const quoteAfterClose = useRef(null);
  function openDetail(item,event) { opener.current=event.currentTarget;setDetail(item);dialog.current?.showModal(); }
  function closeDetail() {
    if (quoteAfterClose.current) { const id=quoteAfterClose.current;quoteAfterClose.current=null;onQuote(id); }
    else opener.current?.focus({preventScroll:true});
  }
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
              <div className="service-card-top"><Icon aria-hidden="true" /><span>{String(services.findIndex(service=>service.id===item.id)+1).padStart(2,"0")}</span></div>
              <h3>{item.title}</h3><p>{item.description}</p>
              <div className="service-actions"><button type="button" className="text-link" onClick={event=>openDetail(item,event)}>View details <FiArrowUpRight aria-hidden="true"/></button><button type="button" className="text-link" onClick={() => onQuote(item.id)}>Add to quote <FiArrowUpRight aria-hidden="true"/></button></div>
            </Motion.article>;
          })}
        </div>
        <dialog ref={dialog} className="service-dialog" aria-labelledby="service-dialog-title" onClose={closeDetail} onClick={event=>{if(event.target===event.currentTarget)dialog.current?.close();}}>
          <div className="service-dialog-inner"><div className="service-dialog-top"><p className="eyebrow">KJO / SERVICE DETAILS</p><button type="button" className="icon-button" aria-label="Close service details" onClick={()=>dialog.current?.close()}><FiX/></button></div>
          {detail && <><h3 id="service-dialog-title">{detail.title}</h3><p>{detail.description}</p><h4>What you can inquire about</h4><ul>{serviceDetails[detail.id].examples.map(item=><li key={item}>{item}</li>)}</ul><h4>Before requesting a quote</h4><ul>{serviceDetails[detail.id].questions.map(item=><li key={item}>{item}</li>)}</ul><p className="form-notice">These are inquiry examples. Confirm specifications, availability and pricing with KJO.</p><button type="button" className="button button-dark" onClick={()=>{quoteAfterClose.current=detail.id;dialog.current?.close();}}>Add service to quote <FiArrowUpRight aria-hidden="true"/></button></>}
          </div>
        </dialog>
        {!results.length && <div className="empty-state"><p>No services match your search.</p><button type="button" className="button button-outline" onClick={() => {setQuery("");setGroup("all");}}>Clear filters</button></div>}
      </div>
    </section>
  );
}
