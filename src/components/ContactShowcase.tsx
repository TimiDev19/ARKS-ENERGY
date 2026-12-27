'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Mail, Phone, MapPin, Copy, Check } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { company } from '@/data/company';

export function ContactShowcase() {
 const reduced=useReducedMotion();
 const [copyStatus,setCopyStatus]=useState<'idle'|'copied'|'failed'>('idle');
 useEffect(()=>{
   if(copyStatus==='idle')return;
   const timer=window.setTimeout(()=>setCopyStatus('idle'),3500);
   return ()=>window.clearTimeout(timer);
 },[copyStatus]);
 async function copyEmail(){
   try{await navigator.clipboard.writeText(company.email);setCopyStatus('copied');}
   catch{setCopyStatus('failed');}
 }
 const details=[
   {label:'Email',value:company.email,href:'mailto:'+company.email,Icon:Mail},
   {label:'Telephone',value:company.phone,href:'tel:'+company.phone.replace(/\s/g,''),Icon:Phone},
   {label:'Office',value:company.address,href:undefined,Icon:MapPin},
 ];
 return <section id="contact" className="contact-feature">
  <div className="contact-feature-bg" aria-hidden="true"><Image src="/images/industrial.jpg" alt="" fill sizes="100vw"/></div>
  <div className="container contact-feature-inner">
   <motion.div className="contact-feature-copy" initial={reduced?false:{opacity:.75,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:reduced?0:.65,ease:[.22,1,.36,1]}}>
    <div className="contact-kicker"><span/> Contact Arks Energy</div>
    <h2>Let’s discuss your<br/>energy needs.</h2>
    <p>Connect with our team in Lagos to discuss fuel supply, power systems, logistics or engineering requirements.</p>
    <div className="contact-feature-actions">
     <Link className="contact-main-action" href="/contact">Contact Our Team <ArrowUpRight size={18}/></Link>
     <Link className="contact-quote-action" href="/request-a-quote">Request a Quote <ArrowUpRight size={17}/></Link>
    </div>
   </motion.div>
   <motion.div className="contact-glass"
    initial={reduced?false:{opacity:.7,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}}
    transition={{duration:reduced?0:.7,delay:reduced?0:.12,ease:[.22,1,.36,1]}}>
    <div className="contact-glass-heading"><span className="contact-glass-dot"/> Get in touch</div>
    {details.map(({label,value,href,Icon})=><div className="contact-detail" key={label}>
     <span className="contact-detail-icon"><Icon size={19}/></span>
     <div><span className="contact-detail-label">{label}</span>{href?<a href={href}>{value}</a>:<p>{value}</p>}</div>
     {label==='Email' && <button type="button" className="copy-email" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">{copyStatus==='copied'?<Check size={16}/>:<Copy size={16}/>}</button>}
    </div>)}
    <div className="copy-feedback" role="status">{copyStatus==='copied'?'Email address copied.':copyStatus==='failed'?'Copy unavailable. Use the email link above.':''}</div>
   </motion.div>
  </div>
 </section>;
}
