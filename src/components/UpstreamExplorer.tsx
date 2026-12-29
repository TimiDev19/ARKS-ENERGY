'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Blocks, Search, RotateCcw, Handshake, FileCheck2, ClipboardCheck, Route, Users } from 'lucide-react';
import { upstreamServices } from '@/data/clients';

const capabilities = [
 {short:'Acquisition', icon:Blocks, description:'Facilitation for prospective investors pursuing oil block or oil well acquisitions in Nigeria.'},
 {short:'Opportunities', icon:Search, description:'Support in identifying oil and gas investment opportunities aligned with an investor’s interests.'},
 {short:'Redevelopment', icon:RotateCcw, description:'Facilitation of rehabilitation and redevelopment opportunities for dormant oil wells.'},
 {short:'Partnerships', icon:Handshake, description:'Support for connecting potential joint venture partners and developing strategic relationships.'},
 {short:'Licensing', icon:FileCheck2, description:'Assistance with petroleum licensing, permits and regulatory approvals in coordination with relevant authorities.'},
 {short:'Due diligence', icon:ClipboardCheck, description:'Coordination of technical and commercial due diligence with qualified professionals.'},
 {short:'Bidding support', icon:Route, description:'Support throughout the bidding, acquisition and investment process.'},
 {short:'Engagement', icon:Users, description:'Facilitation of engagement with communities and relevant stakeholders.'},
] as const;

export function UpstreamExplorer() {
 const [active,setActive]=useState(0);
 const buttons=useRef<(HTMLButtonElement|null)[]>([]);
 const id=useId();
 const reduced=useReducedMotion();
 const item=capabilities[active];
 const Icon=item.icon;
 function select(index:number,focus=false) {
  const next=(index+capabilities.length)%capabilities.length;
  setActive(next);
  if(focus) buttons.current[next]?.focus();
 }
 function onKeyDown(event:KeyboardEvent<HTMLButtonElement>,index:number) {
  if(['ArrowRight','ArrowLeft','Home','End'].includes(event.key)) {
   event.preventDefault();
   select(event.key==='Home'?0:event.key==='End'?capabilities.length-1:index+(event.key==='ArrowRight'?1:-1),true);
  }
 }
 return <div className="upstream-explorer">
  <div className="upstream-tabs" role="tablist" aria-label="Upstream investment capabilities">
   {capabilities.map(({short,icon:TabIcon},index)=><button key={short} type="button" role="tab"
    id={id+'-tab-'+index} aria-selected={active===index} aria-controls={id+'-panel'}
    tabIndex={active===index?0:-1} ref={el=>{buttons.current[index]=el;}}
    onClick={()=>select(index)} onKeyDown={event=>onKeyDown(event,index)}>
    <TabIcon size={19} strokeWidth={1.7}/><span>{short}</span>
   </button>)}
  </div>
  <div className="upstream-panel" role="tabpanel" id={id+'-panel'} aria-labelledby={id+'-tab-'+active} tabIndex={0}>
   <div className="upstream-panel-icon"><Icon size={30} strokeWidth={1.4}/></div>
   <div className="upstream-panel-copy">
    <AnimatePresence mode="wait" initial={false}>
     <motion.div key={active} initial={{opacity:0,y:reduced?0:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.2}}>
      <span className="upstream-count">Capability {String(active+1).padStart(2,'0')} / 08</span>
      <h4>{upstreamServices[active]}</h4>
      <p>{item.description}</p>
     </motion.div>
    </AnimatePresence>
   </div>
   <div className="upstream-controls">
    <button type="button" onClick={()=>select(active-1)} aria-label="Previous capability"><ArrowLeft size={18}/></button>
    <button type="button" onClick={()=>select(active+1)} aria-label="Next capability"><ArrowRight size={18}/></button>
   </div>
  </div>
 </div>;
}
