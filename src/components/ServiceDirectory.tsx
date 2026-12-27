'use client';
import { useId, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Droplets, Sun, Truck, Radio, Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { services } from '@/data/services';

const icons=[Droplets,Sun,Truck,Radio];

export function ServiceDirectory() {
 const [active,setActive]=useState(0);
 const buttons=useRef<(HTMLButtonElement|null)[]>([]);
 const id=useId();
 const reduced=useReducedMotion();
 const service=services[active];
 function select(i:number,focus=false){
   const next=(i+services.length)%services.length;
   setActive(next);
   if(focus)buttons.current[next]?.focus();
 }
 function onKey(e:React.KeyboardEvent<HTMLButtonElement>,i:number){
   if(e.key==='ArrowDown'||e.key==='ArrowUp'||e.key==='Home'||e.key==='End'){
     e.preventDefault();
     select(e.key==='Home'?0:e.key==='End'?services.length-1:i+(e.key==='ArrowDown'?1:-1),true);
   }
 }
 return <section className="section directory-section">
  <div className="container">
   <motion.div className="directory-heading" initial={reduced?false:{opacity:.75,y:16}} whileInView={{opacity:1,y:0}}
     viewport={{once:true,amount:.3}} transition={{duration:reduced?0:.6,ease:[.22,1,.36,1]}}>
    <div className="directory-kicker"><span/> Service directory</div>
    <h2>Explore our capabilities.</h2>
    <p>Select a business area to see its services and applications.</p>
   </motion.div>
   <div className="directory-layout">
    <div className="directory-tabs" role="tablist" aria-label="Service categories" aria-orientation="vertical">
     {services.map((s,i)=>{
       const Icon=icons[i];
       return <button key={s.slug} type="button" role="tab" id={id+'-tab-'+i} aria-controls={id+'-panel'}
         aria-selected={active===i} tabIndex={active===i?0:-1} ref={el=>{buttons.current[i]=el}}
         onKeyDown={e=>onKey(e,i)} onClick={()=>select(i)}>
        {active===i && <motion.span className="directory-active" layoutId={id+'-active'} transition={{duration:reduced?0:.25}}/>}
        <span className="directory-icon"><Icon size={21}/></span>
        <span className="directory-tab-title"><small>0{i+1}</small>{s.title}</span>
        <ArrowRight className="directory-tab-arrow" size={17}/>
       </button>;
     })}
    </div>
    <div className="directory-panel" role="tabpanel" id={id+'-panel'} aria-labelledby={id+'-tab-'+active} tabIndex={0}>
     <div className="directory-image">
      <AnimatePresence initial={false}>
       <motion.div key={service.slug} className="directory-image-layer"
         initial={{opacity:0,scale:reduced?1:1.035}} animate={{opacity:1,scale:1}} exit={{opacity:0}}
         transition={{duration:reduced?0:.5}}>
        <Image src={service.image} alt={service.alt} fill sizes="(max-width: 900px) 100vw, 65vw"/>
       </motion.div>
      </AnimatePresence>
      <span className="directory-image-count">0{active+1} / 0{services.length}</span>
     </div>
     <div className="directory-content">
      <AnimatePresence initial={false} mode="wait">
       <motion.div key={service.slug} initial={{opacity:0,y:reduced?0:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.18}}>
        <div className="directory-label">Business capability</div>
        <h3>{service.title}</h3><p>{service.overview}</p>
        <ul className="directory-capabilities">{service.capabilities.map(c=><li key={c}><Check size={15}/>{c}</li>)}</ul>
        <Link href={'/services/'+service.slug} className="directory-link">View service details <ArrowUpRight size={17}/></Link>
       </motion.div>
      </AnimatePresence>
     </div>
    </div>
   </div>
  </div>
 </section>;
}
