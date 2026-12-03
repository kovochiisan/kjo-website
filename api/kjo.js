import { ready,adminReady,live,uploads,db,verifyTurnstile,login,authorize,storeArtwork,getArtwork,notify } from "../server/backend.js";
import { validateSubmission,validateContent,statuses } from "../server/validation.js";
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const reply=(res,code,data)=>res.status(code).json(data);
export default async function handler(req,res){
  res.setHeader("Cache-Control","no-store");
  res.setHeader("X-Content-Type-Options","nosniff");
  res.setHeader("X-Robots-Tag","noindex, nofollow");
  const action=req.query?.action;
  const method=req.method;
  const body=req.body;
  try{
    if(method==="GET"&&action==="config"){
      let descriptions={};
      if(ready())try{const rows=await db("kjo_content?select=id,description");descriptions=Object.fromEntries(rows.map(row=>[row.id,row.description]));}catch{/* static content fallback */}
      return reply(res,200,{enabled:live(),admin:adminReady(),uploads:uploads(),siteKey:live()?process.env.TURNSTILE_SITE_KEY:null,privacyUrl:live()?process.env.KJO_PRIVACY_NOTICE_URL:null,descriptions});
    }
    if(!ready())return reply(res,503,{error:"Backend is not configured."});
    // All browser mutations must come from the configured site origin.
    if(method!=="GET"&&(!process.env.KJO_PUBLIC_ORIGIN||req.headers.origin!==process.env.KJO_PUBLIC_ORIGIN))return reply(res,403,{error:"Origin not allowed."});
    if(method==="POST"&&action==="submit"){
      if(!live())return reply(res,503,{error:"Online submission is not enabled."});
      let input;
      try{input=validateSubmission(body,uploads());}catch(error){return reply(res,400,{error:error.message});}
      if(!await verifyTurnstile(body.token))return reply(res,400,{error:"Verification expired or failed. Please verify again."});
      const id=await db("rpc/kjo_create_request",{method:"POST",body:JSON.stringify({p_name:input.data.name,p_email:input.data.email,p_text:input.text})});
      const artwork=await storeArtwork(id,input.files);
      let recorded=true;
      if(artwork.saved.length)try{await db("kjo_requests?id=eq."+id,{method:"PATCH",headers:{Prefer:"return=minimal"},body:JSON.stringify({artwork:artwork.saved})});}catch{recorded=false;}
      const notified=await notify(id);
      return reply(res,201,{id,notificationSent:notified,uploaded:recorded?artwork.saved.length:0,failed:recorded?artwork.failed:input.files.map(file=>file.name)});
    }
    if(method==="POST"&&action==="login"){
      if(!adminReady())return reply(res,503,{error:"Admin authentication is not configured."});
      if(typeof body?.email!=="string"||body.email.length>254||typeof body?.password!=="string"||body.password.length>1024)return reply(res,400,{error:"Invalid credentials."});
      const token=await login(body.email,body.password);
      return token?reply(res,200,{token}):reply(res,401,{error:"Sign-in failed."});
    }
    if(!await authorize(req.headers.authorization))return reply(res,401,{error:"Administrator sign-in required."});
    if(method==="GET"&&action==="requests"){
      const offset=Math.max(0,Math.min(10000,Number(req.query.offset)||0));
      return reply(res,200,{requests:await db("kjo_requests?select=*&order=created_at.desc&limit=25&offset="+Math.floor(offset))});
    }
    if(method==="PATCH"&&action==="status"){
      if(typeof body?.id!=="string"||!uuid.test(body.id)||!statuses.includes(body.status))return reply(res,400,{error:"Invalid status."});
      const rows=await db("kjo_requests?id=eq."+body.id,{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify({status:body.status})});
      return rows.length?reply(res,200,{ok:true}):reply(res,404,{error:"Request not found."});
    }
    if(method==="PATCH"&&action==="content"){
      let content;try{content=validateContent(body?.id,body?.description);}catch(error){return reply(res,400,{error:error.message});}
      await db("kjo_content?on_conflict=id",{method:"POST",headers:{Prefer:"resolution=merge-duplicates,return=minimal"},body:JSON.stringify(content)});
      return reply(res,200,{ok:true});
    }
    if(method==="GET"&&action==="download"){
      const id=req.query.id,path=req.query.path;
      if(typeof id!=="string"||!uuid.test(id)||typeof path!=="string"||!path.startsWith(id+"/")||!uuid.test(path.slice(id.length+1)))return reply(res,400,{error:"Invalid file."});
      const rows=await db("kjo_requests?id=eq."+id+"&select=artwork");
      const file=rows[0]?.artwork?.find(item=>item.path===path);
      if(!file)return reply(res,404,{error:"File not found."});
      const object=await getArtwork(path);
      if(!object.ok)return reply(res,404,{error:"File unavailable."});
      res.setHeader("Content-Type","application/octet-stream");
      res.setHeader("Content-Disposition","attachment; filename*=UTF-8''"+encodeURIComponent(file.name));
      return res.status(200).send(Buffer.from(await object.arrayBuffer()));
    }
    return reply(res,405,{error:"Unsupported action."});
  }catch{return reply(res,503,{error:"Service temporarily unavailable. Please try again or contact KJO manually."});}
}
