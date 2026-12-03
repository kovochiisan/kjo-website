import { useEffect,useRef,useState } from "react";
import { backend } from "../lib/backend.js";
let turnstileScript;
function loadTurnstile(){
  if(window.turnstile)return Promise.resolve();
  if(!turnstileScript)turnstileScript=new Promise((resolve,reject)=>{
    const script=document.createElement("script");script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";script.async=true;
    script.onload=resolve;script.onerror=()=>{turnstileScript=undefined;script.remove();reject(Error("Verification unavailable."));};document.head.appendChild(script);
  });
  return turnstileScript;
}
export default function OnlineRequest({config,data,lines,artwork}){
  const [consent,setConsent]=useState(false),[token,setToken]=useState(""),[files,setFiles]=useState([]),[busy,setBusy]=useState(false),[result,setResult]=useState(null),[error,setError]=useState("");
  const widget=useRef(null),host=useRef(null);
  useEffect(()=>{
    let active=true;
    if(!consent)return;
    loadTurnstile().then(()=>{if(active&&host.current)widget.current=window.turnstile.render(host.current,{sitekey:config.siteKey,action:"kjo_quote",callback:setToken,"expired-callback":()=>setToken(""),"error-callback":()=>{setToken("");setError("Verification unavailable.");}});}).catch(()=>{if(active)setError("Verification unavailable.");});
    return ()=>{active=false;if(widget.current!==null){window.turnstile?.remove(widget.current);widget.current=null;}};
  },[consent,config.siteKey]);
  async function send(){
    setBusy(true);setError("");
    try{
      const selected=await Promise.all(files.map(file=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve({name:file.name,base64:String(reader.result).split(",")[1]});reader.onerror=reject;reader.readAsDataURL(file);})));
      const response=await backend("submit",{method:"POST",body:{data,lines,artwork,files:selected,consent,token}});
      setResult(response);
    }catch(err){setError(err.message||"Could not submit.");setToken("");if(widget.current!==null)window.turnstile?.reset(widget.current);}
    finally{setBusy(false);}
  }
  return <div className="online-request">
    <h4>Send request online</h4>
    {result?<div role="status"><p><strong>Request saved.</strong></p><p>Reference: {result.id}</p><p>{result.notificationSent?"Business notification accepted by the email provider.":"Email notification was not confirmed. Keep your reference and contact KJO if needed."}</p>{result.failed.length>0&&<p>Some files were not saved. Send them separately.</p>}</div>:<>
      <p className="form-notice">Your contact details and project request will be stored for KJO staff to review. This is not an order or confirmed quotation.</p>
      {config.uploads&&<label>Optional private attachments (PDF, PNG, JPG; 2 MiB total)<input type="file" multiple accept=".pdf,.png,.jpg,.jpeg" disabled={busy} onChange={event=>{const list=Array.from(event.target.files);if(list.length>5||list.reduce((sum,file)=>sum+file.size,0)>2*1024*1024){setFiles([]);event.target.value="";setError("Choose up to five files, 2 MiB total.");}else{setFiles(list);setError("");}}}/></label>}
      <label className="consent-label"><input type="checkbox" checked={consent} disabled={busy} onChange={e=>{setConsent(e.target.checked);setToken("");}}/><span>I agree to send this request and any selected attachments according to the <a href={config.privacyUrl} target="_blank" rel="noopener noreferrer">privacy notice</a>.</span></label>
      {consent&&<div ref={host}/>}
      <button className="button button-dark" type="button" disabled={!consent||!token||busy} onClick={send}>{busy?"Sending…":"Submit quotation request"}</button>
      <p className="form-notice" role="status">{error}</p>
    </>}
  </div>;
}
