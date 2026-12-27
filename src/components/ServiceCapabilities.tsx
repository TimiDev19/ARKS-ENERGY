'use client';
import { useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { capabilityDetails } from '@/data/service-details';

export function ServiceCapabilities({slug,items}:{slug:string;items:readonly string[]}) {
 const [active,setActive]=useState(0);
 const buttons=useRef<(HTMLButtonElement|null)[]>([]);
 const id=useId();
 const reduced=useReducedMotion();
 function select(i:number,focus=false){
  const next=(i+items.length)%items.length;
  setActive(next);
  if(focus)buttons.current[next]?.focus();
 }
 function key(e:React.KeyboardEvent<HTMLButtonElement>,i:number){
  if(e.key==='ArrowDown'||e.key==='ArrowUp'||e.key==='Home'||e.key==='End'){
   e.preventDefault();select(e.key==='Home'?0:e.key==='End'?items.length-1:i+(e.key==='ArrowDown'?1:-1),true);
  }
 }
 return <div className="capability-explorer">
  <div className="capability-tabs" role="tablist" aria-label="Service capabilities" aria-orientation="vertical">
   {items.map((item,i)=><button key={item} type="button" role="tab" id={id+'-tab-'+i}
    aria-selected={i===active} aria-controls={id+'-panel'} tabIndex={i===active?0:-1}
    ref={el=>{buttons.current[i]=el}} onKeyDown={e=>key(e,i)} onClick={()=>select(i)}>
     <span className="capability-number">0{i+1}</span><span>{item}</span><ArrowRight size={16}/>
   </button>)}
  </div>
  <div className="capability-panel" role="tabpanel" id={id+'-panel'} aria-labelledby={id+'-tab-'+active} tabIndex={0}>
   <div className="capability-panel-top"><span className="capability-indicator"/><span>Capability {String(active+1).padStart(2,'0')}</span></div>
   <AnimatePresence mode="wait" initial={false}>
    <motion.div key={active} initial={{opacity:0,y:reduced?0:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.22}}>
     <Check className="capability-check" size={23}/><h3>{items[active]}</h3>
     <p>{capabilityDetails[slug]?.[active]}</p>
    </motion.div>
   </AnimatePresence>
   <div className="capability-controls">
    <button type="button" onClick={()=>select(active-1)} aria-label="Previous capability"><ArrowLeft size={17}/></button>
    <button type="button" onClick={()=>select(active+1)} aria-label="Next capability"><ArrowRight size={17}/></button>
   </div>
  </div>
 </div>;
}
