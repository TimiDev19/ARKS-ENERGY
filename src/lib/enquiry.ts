import { NextResponse } from 'next/server';
import { contactSchema, quoteSchema } from './validation';
const hits = new Map<string,{count:number;until:number}>();
export async function handleEnquiry(request:Request, kind:'contact'|'quote') {
  const origin=request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return NextResponse.json({error:'Invalid origin.'},{status:403});
  if (Number(request.headers.get('content-length')||0)>16000) return NextResponse.json({error:'Request too large.'},{status:413});
  const key=(request.headers.get('x-forwarded-for')||'local').split(',')[0].trim();
  const now=Date.now();
  if(hits.size>5000) for(const [k,v] of hits) if(v.until<now) hits.delete(k);
  const hit=hits.get(key);
  if(hit && hit.until>now && hit.count>=10) return NextResponse.json({error:'Too many requests. Please try again later.'},{status:429});
  hits.set(key,hit&&hit.until>now?{...hit,count:hit.count+1}:{count:1,until:now+600000});
  let raw:unknown;
  try {const body=await request.text(); if(body.length>16000)return NextResponse.json({error:'Request too large.'},{status:413}); raw=JSON.parse(body);} catch{return NextResponse.json({error:'Invalid request.'},{status:400});}
  const parsed=(kind==='quote'?quoteSchema:contactSchema).safeParse(raw);
  if(!parsed.success)return NextResponse.json({error:'Please check the required fields.'},{status:400});
  if(parsed.data.website)return NextResponse.json({error:'Invalid submission.'},{status:400});
  const token=process.env.RESEND_API_KEY, from=process.env.ENQUIRY_FROM_EMAIL, to=process.env.ENQUIRY_TO_EMAIL;
  if(!token||!from||!to)return NextResponse.json({error:'Online delivery is currently unavailable. Please email businesssupport@arksenergy.com.'},{status:503});
  const fields=Object.fromEntries(Object.entries(parsed.data).filter(([k])=>k!=='website'));
  const body=Object.entries(fields).filter(([,v])=>v).map(([k,v])=>k+': '+v).join('\n');
  try {
    const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({from,to:[to],reply_to:parsed.data.email,subject:'Arks Energy '+kind+' enquiry',text:body}),signal:AbortSignal.timeout(12000)});
    if(!response.ok)throw new Error('Delivery failed');
    return NextResponse.json({ok:true});
  }catch{return NextResponse.json({error:'Delivery failed. Please try again or email our team.'},{status:502});}
}
