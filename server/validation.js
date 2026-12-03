import { requestErrors, buildRequest } from "../src/lib/request.js";
import { services } from "../src/data/services.js";
export const statuses=["new","reviewing","responded","closed"];
export const maxUploadBytes=2*1024*1024;
const string=(value,max)=>typeof value==="string"&&value.length<=max ? value.trim() : null;
// Reject ASCII control characters explicitly; do not weaken filename checks.
const hasControl=value=>Array.from(value).some(character=>character.charCodeAt(0)<32);
const validFile=(file)=>{
  if(!file||typeof file!=="object"||typeof file.base64!=="string"||file.base64.length>Math.ceil(maxUploadBytes/3)*4||!/^[A-Za-z0-9+/]+={0,2}$/.test(file.base64))throw Error("Invalid file.");
  const name=string(file.name,180);
  if(!name||hasControl(name)||/[\\/]/.test(name))throw Error("Invalid filename.");
  const bytes=Buffer.from(file.base64,"base64");
  if(!bytes.length||bytes.length>maxUploadBytes)throw Error("Artwork is too large.");
  const ext=name.toLowerCase().split(".").pop();
  const pdf=bytes.subarray(0,5).toString("ascii")==="%PDF-";
  const png=bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  const jpeg=bytes[0]===255&&bytes[1]===216&&bytes[2]===255;
  const type=ext==="pdf"&&pdf?"application/pdf":ext==="png"&&png?"image/png":["jpg","jpeg"].includes(ext)&&jpeg?"image/jpeg":null;
  if(!type)throw Error("Only PDF, PNG and JPEG files with matching signatures are accepted.");
  return {name,type,bytes};
};
export function validateSubmission(body,allowUploads){
  if(!body||typeof body!=="object"||Array.isArray(body)||body.consent!==true)throw Error("Consent is required.");
  const data={name:string(body.data?.name,120),email:string(body.data?.email,254),deadline:string(body.data?.deadline,10),message:string(body.data?.message,3000)};
  if(Object.values(data).includes(null)||data.deadline&&!/^\d{4}-\d{2}-\d{2}$/.test(data.deadline))throw Error("Invalid customer details.");
  if(!Array.isArray(body.lines)||body.lines.length<1||body.lines.length>8)throw Error("Add 1 to 8 service items.");
  const lines=body.lines.map(line=>{const item={service:string(line?.service,40),quantity:string(line?.quantity,12),specifications:string(line?.specifications,500),artwork:string(line?.artwork,80)};if(Object.values(item).includes(null))throw Error("Invalid service item.");return item;});
  if(Object.keys(requestErrors(data,lines)).length)throw Error("Complete the required request fields.");
  const raw=body.files??[];
  if(!Array.isArray(raw)||raw.length>5||(!allowUploads&&raw.length))throw Error("File uploads are disabled or invalid.");
  const files=raw.map(validFile);
  if(files.reduce((sum,file)=>sum+file.bytes.length,0)>maxUploadBytes)throw Error("Total artwork must be 2 MiB or less.");
  const artwork=Array.isArray(body.artwork)?body.artwork.slice(0,5).map(item=>({name:string(item?.name,180),size:Number(item?.size)})).filter(item=>item.name&&!hasControl(item.name)&&Number.isFinite(item.size)&&item.size>=0&&item.size<=20*1024*1024):[];
  return {data,lines,files,text:buildRequest(data,lines,artwork)};
}
export function validateContent(id,description){
  const value=string(description,500);
  if(!services.some(service=>service.id===id)||!value)throw Error("Invalid service description.");
  return {id,description:value,updated_at:new Date().toISOString()};
}
