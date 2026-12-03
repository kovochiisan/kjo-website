import { useMotionPreferences, reveal, entrance, press } from "../lib/motion.js";
import { motion as Motion } from "framer-motion";
import { useState } from "react";
import { FiArrowUpRight, FiCopy, FiMapPin } from "react-icons/fi";
import { services } from "../data/services.js";
import { quotationErrors, buildQuotation } from "../lib/quotation.js";
const facebook="https://www.facebook.com/kjoprintsandadvertisingsolutions";
const map="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d383.92308241900663!2d123.91295931486195!3d10.306955102735864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a9996f2cd991bb%3A0x2ad66f0100994937!2sKJO%20PRINTS%20AND%20ADVERTISING%20SOLUTIONS!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph&t=k";
export default function Contact({service,onServiceChange}) {
  const { reduced } = useMotionPreferences();
  const [data,setData]=useState({name:"",email:"",quantity:"",deadline:"",specifications:"",artwork:"",message:""});
  const [draft,setDraft]=useState("");
  const [draftService,setDraftService]=useState("");
  const [status,setStatus]=useState("");
  const [mapVisible,setMapVisible]=useState(false);
  const visibleDraft=draft && draftService===service;
  const selected=services.find(s=>s.id===service);
  function change(e){ const {name,value}=e.target;setData(prev=>({...prev,[name]:value}));setDraft("");setStatus("");}
  function submit(e){
    e.preventDefault();
    const input={...data,service}, errors=quotationErrors(input);
    if(Object.keys(errors).length){setDraft("");setStatus(Object.values(errors).join(" "));return;}
    setDraft(buildQuotation(input));setDraftService(service);setStatus("Your draft is ready. Nothing has been sent.");
  }
  async function copy(){
    try{await navigator.clipboard.writeText(draft);setStatus("Copied. Paste your request into a message on the KJO Facebook page.");}
    catch{setStatus("Copy unavailable. Select and copy the text manually.");}
  }
  return (
    <section id="contact" className="section contact-section">
      <div className="wrap contact-grid">
        <Motion.div className="contact-copy motion-reveal" {...reveal(reduced)}>
          <p className="eyebrow"><span className="section-index">04</span> LET'S GET STARTED</p>
          <h2>Have a project<br/>in mind?</h2>
          <p>Share your requirements, preferred materials and timeline. Prepare a quotation request to discuss with KJO.</p>
          <ol className="contact-steps"><li><span>01</span> Tell us what you need</li><li><span>02</span> Prepare your request</li><li><span>03</span> Contact KJO via Facebook</li></ol>
          <a className="button button-lime" href={facebook} target="_blank" rel="noopener noreferrer">KJO on Facebook <FiArrowUpRight aria-hidden="true"/></a>
          <div className="location-block"><p><FiMapPin aria-hidden="true"/> Cebu City, Philippines</p>{mapVisible?<iframe title="KJO location map from original website" src={map} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>:<button type="button" className="map-toggle" onClick={()=>setMapVisible(true)}>Load Google Maps ↗</button>}<small>Location and contact details should be confirmed with the business.</small></div>
        </Motion.div>
        <Motion.div className="quote-panel motion-reveal" {...reveal(reduced, .08, 14)}>
          <h3>Request a quotation</h3>
          <p className="form-intro">Prepare your project brief. Required fields are marked with an asterisk.</p>
          <form onSubmit={submit}>
            <div className="field-grid">
              <label>Name *<input name="name" autoComplete="name" required maxLength={120} value={data.name} onChange={change} placeholder="Your name"/></label>
              <label>Email *<input name="email" type="email" autoComplete="email" required maxLength={254} value={data.email} onChange={change} placeholder="you@example.com"/></label>
            </div>
            <label>Service *<select id="quote-service" required value={service} onChange={e=>{onServiceChange(e.target.value);setDraft("");setStatus("");}}><option value="">Select a service</option>{services.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}<option value="other">Other / Not sure</option></select></label>
            <div className="field-grid">
              <label>Quantity<input name="quantity" type="number" min="1" max="10000000" step="1" placeholder="e.g. 100" value={data.quantity} onChange={change}/></label>
              <label>Preferred deadline<input type="date" name="deadline" value={data.deadline} onChange={change}/></label>
            </div>
            <label>Specifications<input name="specifications" maxLength={500} placeholder="Size, material, finish" value={data.specifications} onChange={change}/><small>{selected?.prompt || "Include relevant dimensions and materials."}</small></label>
            <label>Artwork status<select name="artwork" value={data.artwork} onChange={change}><option value="">Select status (optional)</option><option>Ready to print</option><option>Needs revisions</option><option>Need design assistance</option><option>Not applicable</option></select></label>
            <label>Project details *<textarea name="message" rows={4} required maxLength={3000} value={data.message} onChange={change} placeholder="Tell us about your project"/></label>
            <Motion.button {...press(reduced)} className="button button-dark submit-button" type="submit">Prepare quotation request <FiArrowUpRight aria-hidden="true"/></Motion.button>
            <p className="form-notice">This frontend prototype prepares a local draft only. No message is sent or stored, and no price is calculated.</p>
          </form>
          <p className="form-status" role="status">{draft && !visibleDraft ? "Service changed. Prepare a new request." : status}</p>
          {visibleDraft && <Motion.div className="draft-panel motion-reveal" {...entrance(reduced, 0, 12)}><h4>Your quotation draft</h4><textarea readOnly aria-label="Prepared quotation draft" value={draft} rows={8}/><div className="actions"><button type="button" className="button button-dark" onClick={copy}><FiCopy aria-hidden="true"/> Copy request</button><a href={facebook} target="_blank" rel="noopener noreferrer" className="button button-outline">Open Facebook <FiArrowUpRight aria-hidden="true"/></a></div></Motion.div>}
        </Motion.div>
      </div>
    </section>
  );
}
