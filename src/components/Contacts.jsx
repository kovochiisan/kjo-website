import OnlineRequest from "./OnlineRequest";
import { useMotionPreferences, reveal, entrance, press } from "../lib/motion.js";
import { motion as Motion } from "framer-motion";
import { useState } from "react";
import { createPortal } from "react-dom";
import { FiArrowUpRight, FiCopy, FiMapPin, FiPlus, FiTrash2, FiFileText, FiPaperclip, FiDownload } from "react-icons/fi";
import { services } from "../data/services.js";
import { blankLine, MAX_LINES, artworkManifest, requestErrors, buildRequest } from "../lib/request.js";
const facebook="https://www.facebook.com/kjoprintsandadvertisingsolutions";
const map="https://maps.google.com/maps?q=KJO%20PRINTS%20AND%20ADVERTISING%20SOLUTIONS%2C%20Cebu%20City%2C%20Philippines&t=k&z=18&output=embed";
export default function Contact({lines,setLines,nextKey,config}) {
  const { reduced } = useMotionPreferences();
  const [data,setData]=useState({name:"",email:"",deadline:"",message:""});
  const [artwork,setArtwork]=useState([]);
  const [fileStatus,setFileStatus]=useState("");
  const [draft,setDraft]=useState("");
  const [draftSignature,setDraftSignature]=useState("");
  const [status,setStatus]=useState("");
  const signature=JSON.stringify([data,lines,artwork]);
  const visibleDraft=Boolean(draft && draftSignature===signature);
  function change(e){const {name,value}=e.target;setData(prev=>({...prev,[name]:value}));setStatus("");}
  function updateLine(key,name,value){setLines(previous=>previous.map(line=>line.key===key?{...line,[name]:value}:line));setStatus("");}
  function addLine(){const key=nextKey.current++;setLines(previous=>previous.length<MAX_LINES?[...previous,blankLine(key)]:previous);setStatus("");}
  function removeLine(key){setLines(previous=>previous.length>1?previous.filter(line=>line.key!==key):previous);setStatus("");}
  function selectFiles(event){
    const {accepted,rejected}=artworkManifest(event.target.files);
    setArtwork(accepted);setFileStatus(rejected.length?"Some files were not included. Use supported formats, maximum 5 files and 20 MB each.":"");event.target.value="";
  }
  function submit(e){
    e.preventDefault();
    const errors=requestErrors(data,lines);
    if(Object.keys(errors).length){setDraft("");setStatus(Object.values(errors).join(" "));return;}
    setDraft(buildRequest(data,lines,artwork));setDraftSignature(signature);setStatus("Your request is ready. Nothing has been sent.");
  }
  async function copy(){
    try{await navigator.clipboard.writeText(draft);setStatus("Copied. Paste your request into a message on the KJO Facebook page.");}
    catch{setStatus("Copy unavailable. Select and copy the text manually.");}
  }
  function downloadText(){
    const url=URL.createObjectURL(new Blob([draft],{type:"text/plain;charset=utf-8"}));
    const link=document.createElement("a");link.href=url;link.download="KJO-quotation-request.txt";document.body.appendChild(link);link.click();link.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return (
    <section id="contact" className="section contact-section">
      <div className="wrap contact-grid">
        <Motion.div className="contact-copy motion-reveal" {...reveal(reduced)}>
          <p className="eyebrow"><span className="section-index">05</span> LET'S GET STARTED</p>
          <h2>Have a project<br/>in mind?</h2>
          <p>Build one request for multiple services. Include your project requirements, preferred materials and timeline.</p>
          <ol className="contact-steps"><li><span>01</span> Choose your services</li><li><span>02</span> Prepare your request</li><li><span>03</span> Contact KJO via Facebook</li></ol>
          <a className="button button-lime" href={facebook} target="_blank" rel="noopener noreferrer">KJO on Facebook <FiArrowUpRight aria-hidden="true"/></a>
          <div className="location-block"><p><FiMapPin aria-hidden="true"/> Cebu City, Philippines</p><iframe title="KJO location — Google Maps satellite view" src={map} loading="eager" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/><small>Location and contact details should be confirmed with the business.</small></div>
        </Motion.div>
        <Motion.div className="quote-panel motion-reveal" {...reveal(reduced, .08, 14)}>
          <h3>Request a quotation</h3>
          <p className="form-intro">Add up to eight service lines. Required fields are marked with an asterisk.</p>
          <form onSubmit={submit}>
            <div className="field-grid">
              <label>Name *<input name="name" autoComplete="name" required maxLength={120} value={data.name} onChange={change} placeholder="Your name"/></label>
              <label>Email *<input name="email" type="email" autoComplete="email" required maxLength={254} value={data.email} onChange={change} placeholder="you@example.com"/></label>
            </div>
            <div className="quote-items-heading"><h4 id="quote-items-heading" tabIndex={-1}>Requested services</h4><span>{lines.length} / {MAX_LINES}</span></div>
            {lines.map((line,index)=><fieldset key={line.key} className="quote-line">
              <legend>Item {String(index+1).padStart(2,"0")}</legend>
              {lines.length>1 && <button className="remove-line" type="button" aria-label={"Remove item "+(index+1)} onClick={()=>removeLine(line.key)}><FiTrash2 aria-hidden="true"/> Remove</button>}
              <label>Service *<select required value={line.service} onChange={e=>updateLine(line.key,"service",e.target.value)}><option value="">Select a service</option>{services.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}<option value="other">Other / Not sure</option></select></label>
              <label>Quantity<input type="number" min="1" max="10000000" step="1" placeholder="e.g. 100" value={line.quantity} onChange={e=>updateLine(line.key,"quantity",e.target.value)}/></label>
              <label>Specifications<input maxLength={500} placeholder="Size, material, finish" value={line.specifications} onChange={e=>updateLine(line.key,"specifications",e.target.value)}/><small>{services.find(s=>s.id===line.service)?.prompt || "Include relevant dimensions and materials."}</small></label>
              <label>Artwork status<select value={line.artwork} onChange={e=>updateLine(line.key,"artwork",e.target.value)}><option value="">Select status (optional)</option><option>Ready to print</option><option>Needs revisions</option><option>Need design assistance</option><option>Not applicable</option></select></label>
            </fieldset>)}
            <button type="button" className="button button-outline add-line" onClick={addLine} disabled={lines.length>=MAX_LINES}><FiPlus aria-hidden="true"/> Add another service</button>
            {lines.length>=MAX_LINES && <p className="form-notice">Maximum eight items. Remove a line before adding another.</p>}
            <label>Preferred deadline<input type="date" name="deadline" value={data.deadline} onChange={change}/></label>
            <label>Project details *<textarea name="message" rows={4} required maxLength={3000} value={data.message} onChange={change} placeholder="Tell us about your project"/></label>
            <div className="artwork-box">
              <h4><FiPaperclip aria-hidden="true"/> Artwork references (optional)</h4><p className="form-notice">Select up to five files, max 20 MB each. This picker lists filenames and sizes only. Attach files separately when contacting KJO, or use the online attachment option if enabled.</p>
              <label className="artwork-picker">Choose or replace reference files<input type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,.ai,.eps,.svg,.psd,.tif,.tiff" onChange={selectFiles}/></label>
              <p role="status" className="form-notice">{fileStatus}</p>
              {artwork.length>0 && <ul className="artwork-list">{artwork.map((file,index)=><li key={index}><span>{file.name} · {Math.round(file.size/1024)} KB</span><button type="button" className="text-link" onClick={()=>setArtwork(previous=>previous.filter((_,i)=>i!==index))} aria-label={"Remove "+file.name}>Remove</button></li>)}</ul>}
            </div>
            <Motion.button {...press(reduced)} className="button button-dark submit-button" type="submit">Prepare quotation request <FiArrowUpRight aria-hidden="true"/></Motion.button>
            <p className="form-notice">Preparing a request is local and does not send anything. No price is calculated.</p>
          </form>
          <p className="form-status" role="status">{draft && !visibleDraft ? "Request changed. Prepare a new draft." : status}</p>
          {visibleDraft && <Motion.div className="draft-panel motion-reveal" {...entrance(reduced, 0, 12)}>
            <h4>Your quotation request</h4><textarea readOnly aria-label="Prepared quotation request" value={draft} rows={12}/>
            <div className="actions"><button type="button" className="button button-dark" onClick={copy}><FiCopy aria-hidden="true"/> Copy request</button><button type="button" className="button button-outline" onClick={()=>window.print()}><FiFileText aria-hidden="true"/> Print / Save PDF</button><button type="button" className="button button-outline" onClick={downloadText}><FiDownload aria-hidden="true"/> Download text</button><a href={facebook} target="_blank" rel="noopener noreferrer" className="button button-outline">Open Facebook <FiArrowUpRight aria-hidden="true"/></a></div>
            <p className="form-notice">Use “Save as PDF” in your browser's print dialog. Send the request and actual artwork files separately to KJO, or use online submission if enabled.</p>
            {config?.enabled && <OnlineRequest key={draftSignature} config={config} data={data} lines={lines} artwork={artwork}/>}
          </Motion.div>}
        </Motion.div>
      </div>
      {visibleDraft && createPortal(<article className="quote-print-sheet"><header><p>KJO PRINTS &amp; ADVERTISING SOLUTIONS</p><h1>Request for Quotation</h1><p>Customer-prepared request — not an issued quotation or confirmed order.</p></header><pre>{draft}</pre></article>,document.body)}
    </section>
  );
}
