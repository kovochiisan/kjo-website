import { randomUUID } from "node:crypto";
const env=process.env;
export const ready=()=>Boolean(env.SUPABASE_URL&&env.SUPABASE_SERVICE_ROLE_KEY);
export const adminReady=()=>Boolean(ready()&&env.SUPABASE_ANON_KEY&&env.KJO_ADMIN_IDS&&env.KJO_PUBLIC_ORIGIN);
const httpsUrl=value=>{try{return new URL(value).protocol==="https:";}catch{return false;}};
export const live=()=>Boolean(ready()&&env.KJO_SUBMISSIONS_ENABLED==="true"&&env.TURNSTILE_SECRET_KEY&&env.TURNSTILE_SITE_KEY&&httpsUrl(env.KJO_PUBLIC_ORIGIN)&&httpsUrl(env.KJO_PRIVACY_NOTICE_URL));
export const uploads=()=>live()&&env.KJO_UPLOADS_ENABLED==="true";
const base=()=>env.SUPABASE_URL.replace(/\/$/,"");
const serviceHeaders=()=>({apikey:env.SUPABASE_SERVICE_ROLE_KEY,Authorization:"Bearer "+env.SUPABASE_SERVICE_ROLE_KEY});
export async function db(path,options={}){
  const response=await fetch(base()+"/rest/v1/"+path,{...options,headers:{...serviceHeaders(),"Content-Type":"application/json",...options.headers},signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw Error("Database operation failed.");
  const text=await response.text();
  return text?JSON.parse(text):null;
}
export async function verifyTurnstile(token){
  if(typeof token!=="string"||!token||token.length>2048)return false;
  const response=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",body:new URLSearchParams({secret:env.TURNSTILE_SECRET_KEY,response:token}),signal:AbortSignal.timeout(10000)});
  if(!response.ok)return false;
  const result=await response.json();
  return result.success===true&&result.hostname===new URL(env.KJO_PUBLIC_ORIGIN).hostname&&result.action==="kjo_quote";
}
export async function login(email,password){
  const response=await fetch(base()+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:env.SUPABASE_ANON_KEY,"Content-Type":"application/json"},body:JSON.stringify({email,password}),signal:AbortSignal.timeout(10000)});
  if(!response.ok)return null;
  const result=await response.json();
  if(!allowed(result.user))return null;
  return result.access_token;
}
function allowed(user){return Boolean(user?.id&&env.KJO_ADMIN_IDS.split(",").map(id=>id.trim()).includes(user.id)&&user.email_confirmed_at);}
export async function authorize(token){
  if(!adminReady()||typeof token!=="string"||!token.startsWith("Bearer ")||token.length>10000)return false;
  const response=await fetch(base()+"/auth/v1/user",{headers:{apikey:env.SUPABASE_ANON_KEY,Authorization:token},signal:AbortSignal.timeout(10000)});
  return response.ok&&allowed(await response.json());
}
export async function storeArtwork(id,files){
  const saved=[],failed=[];
  for(const file of files){
    const path=id+"/"+randomUUID();
    try {
      const response=await fetch(base()+"/storage/v1/object/kjo-artwork/"+path,{method:"POST",headers:{...serviceHeaders(),"Content-Type":file.type,"x-upsert":"false"},body:file.bytes,signal:AbortSignal.timeout(15000)});
      if(!response.ok)throw Error("Storage failed");
      saved.push({path,name:file.name,type:file.type,size:file.bytes.length});
    }catch{failed.push(file.name);}
  }
  return {saved,failed};
}
export async function getArtwork(path){
  return fetch(base()+"/storage/v1/object/authenticated/kjo-artwork/"+path,{headers:serviceHeaders(),signal:AbortSignal.timeout(15000)});
}
export async function notify(id){
  if(!env.RESEND_API_KEY||!env.KJO_MAIL_FROM||!env.KJO_MAIL_TO)return false;
  try{
    const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({from:env.KJO_MAIL_FROM,to:[env.KJO_MAIL_TO],subject:"New KJO quotation request",text:"A new quotation request was saved. Reference: "+id+". Sign in to the KJO admin dashboard to review it."}),signal:AbortSignal.timeout(10000)});
    return response.ok;
  }catch{return false;}
}
