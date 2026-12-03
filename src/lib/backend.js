export async function backend(action,{method="GET",body,token,params={}}={}){
  const query=new URLSearchParams({action,...params});
  const response=await fetch("/api/kjo?"+query,{method,headers:{...(body?{"Content-Type":"application/json"}:{}),...(token?{Authorization:"Bearer "+token}:{})},...(body?{body:JSON.stringify(body)}:{})});
  const result=await response.json();
  if(!response.ok)throw Error(result.error||"Request failed.");
  return result;
}
