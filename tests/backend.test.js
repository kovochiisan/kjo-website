import { test } from "node:test";
import assert from "node:assert/strict";
import { validateSubmission,validateContent,maxUploadBytes } from "../server/validation.js";
const valid={consent:true,data:{name:"Sample",email:"sample@example.com",deadline:"",message:"Example request"},lines:[{service:"printing",quantity:"1",specifications:"A4",artwork:""}],artwork:[],files:[]};
test("valid submission produces a request",()=>{assert.match(validateSubmission(valid,false).text,/Digital & Offset Printing/);});
test("missing consent, malformed payload and overlong fields are rejected",()=>{assert.throws(()=>validateSubmission({...valid,consent:false},false));assert.throws(()=>validateSubmission({...valid,lines:[null]},false));assert.throws(()=>validateSubmission({...valid,data:{...valid.data,message:"x".repeat(3001)}},false));});
test("attachments disabled by default; matching signature required",()=>{const file={name:"sample.pdf",base64:Buffer.from("%PDF-1.7").toString("base64")};assert.throws(()=>validateSubmission({...valid,files:[file]},false));assert.equal(validateSubmission({...valid,files:[file]},true).files[0].type,"application/pdf");assert.throws(()=>validateSubmission({...valid,files:[{...file,name:"sample.jpg"}]},true));});
test("total artwork size is capped",()=>{const bytes=Buffer.alloc(maxUploadBytes);bytes.write("%PDF-");const file={name:"large.pdf",base64:bytes.toString("base64")};assert.throws(()=>validateSubmission({...valid,files:[file,file]},true));});
test("CMS only accepts known IDs and bounded plain text",()=>{assert.equal(validateContent("printing","Updated text").description,"Updated text");assert.throws(()=>validateContent("unknown","text"));assert.throws(()=>validateContent("printing",""));});

test("rejects control characters and path separators in uploaded filenames",()=>{
  const base64=Buffer.from("%PDF-1.7").toString("base64");
  for(const name of ["bad\u0000.pdf","bad\u001f.pdf","folder/file.pdf","folder\\file.pdf"]){
    assert.throws(()=>validateSubmission({...valid,files:[{name,base64}]},true),/Invalid filename/);
  }
  const input=validateSubmission({...valid,artwork:[{name:"bad\u0001.pdf",size:100},{name:"valid.pdf",size:100}]},false);
  assert.doesNotMatch(input.text,/bad/);
  assert.match(input.text,/valid\.pdf/);
});
