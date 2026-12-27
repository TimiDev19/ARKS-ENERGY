'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ClipboardList, MapPin, Mail } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EnquiryForm } from '@/components/EnquiryForm';
import { services } from '@/data/services';
import { company } from '@/data/company';

export function QuoteWorkspace({service=''}:{service?:string}) {
 const [selected,setSelected]=useState(services.some(s=>s.slug===service)?service:'');
 const current=services.find(s=>s.slug===selected);
 const reduced=useReducedMotion();
 return <section id="quote-request" className="section quote-workspace"><div className="container quote-layout">
  <div className="quote-form-card">
   <div className="directory-kicker"><span/> Quote request</div>
   <h2>Tell us about your project.</h2>
   <p className="quote-intro">Share your contact details and the scope of your requirements.</p>
   <EnquiryForm kind="quote" service={service} onServiceChange={setSelected}/>
  </div>
  <aside className="quote-sidebar">
   <div className="quote-scope-card">
    <div className="quote-scope-icon"><ClipboardList size={23}/></div>
    <div className="quote-scope-kicker">Scope guidance</div>
    <h2>{current?'Your selected service':'Preparing your request'}</h2>
    <AnimatePresence mode="wait" initial={false}>
     <motion.div key={selected||'general'} initial={{opacity:0,y:reduced?0:10}} animate={{opacity:1,y:0}}
      exit={{opacity:0}} transition={{duration:reduced?0:.22}}>
      {current ? <>
       <h3>{current.title}</h3><p>{current.approach}</p>
       <Link href={'/services/'+current.slug} className="quote-scope-link">View service details <ArrowUpRight size={16}/></Link>
      </> : <>
       <p>Choose a service to see guidance for your enquiry. Include the location, scope and any timing requirements you have.</p>
       <ul><li>Service and equipment needs</li><li>Project location</li><li>Expected scope and timing</li></ul>
      </>}
     </motion.div>
    </AnimatePresence>
   </div>
   <div className="quote-help-card">
    <span className="quote-help-icon"><Mail size={19}/></span>
    <div><h3>Need help with your request?</h3><p>Contact our team in Lagos.</p>
     <a href={'mailto:'+company.email}>{company.email} <ArrowUpRight size={15}/></a>
    </div>
   </div>
   <div className="quote-location"><MapPin size={17}/><span>{company.address}</span></div>
  </aside>
 </div></section>;
}
