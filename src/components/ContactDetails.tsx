'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { company } from '@/data/company';

export function ContactDetails() {
 const reduced=useReducedMotion();
 const [status,setStatus]=useState<'idle'|'copied'|'failed'>('idle');
 useEffect(()=>{
   if(status==='idle')return;
   const timer=window.setTimeout(()=>setStatus('idle'),3500);
   return ()=>window.clearTimeout(timer);
 },[status]);
 async function copy(){
   try{await navigator.clipboard.writeText(company.email);setStatus('copied');}
   catch{setStatus('failed');}
 }
 const details=[
  {label:'Email',value:company.email,href:'mailto:'+company.email,Icon:Mail},
  {label:'Telephone',value:company.phone,href:'tel:'+company.phone.replace(/ /g,''),Icon:Phone},
  {label:'Office',value:company.address,href:undefined,Icon:MapPin},
 ];
 return <motion.aside className="contact-page-aside"
  initial={reduced?false:{opacity:.75,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}}
  transition={{duration:reduced?0:.6,delay:reduced?0:.1}}>
  <div className="contact-info-card">
   <div className="contact-info-kicker"><span/> Contact details</div>
   <h2>Reach our team</h2>
   {details.map(({label,value,href,Icon})=><div className="contact-info-row" key={label}>
     <span className="contact-info-icon"><Icon size={19}/></span>
     <div><span className="contact-info-label">{label}</span>{href?<a href={href}>{value}</a>:<p>{value}</p>}</div>
     {label==='Email' && <button type="button" className="contact-copy" onClick={copy} aria-label="Copy email address">{status==='copied'?<Check size={16}/>:<Copy size={16}/>}</button>}
   </div>)}
   <div className="contact-copy-status" role="status">{status==='copied'?'Email copied.':status==='failed'?'Copy unavailable. Use the email link.':''}</div>
  </div>
  <div className="contact-quote-card"><div><span className="contact-info-label">Project enquiries</span><h3>Need a quotation?</h3><p>Share your service requirements and project location.</p></div>
   <Link href="/request-a-quote" className="contact-quote-link">Request a Quote <ArrowUpRight size={17}/></Link>
  </div>
 </motion.aside>;
}
