'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Compass, Target, ShieldCheck, Layers } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { company } from '@/data/company';
import { Eyebrow } from '@/components/Shared';

const perspectives = [
 {label:'Who we are', icon:Layers, title:'An energy company with a practical focus.', text:'Arks Energy Limited brings together petroleum supply, power solutions, transport and telecommunications engineering support for businesses in Nigeria.', detail:'Lagos, Nigeria · '+company.registration, image:'/images/arks-storage-tankers.webp', alt:'Arks Energy storage tank and branded tankers'},
 {label:'Our ambition', icon:Compass, title:'A considered view of the future.', text:'Our ambition is to grow as a dependable provider of energy equipment and services, while paying attention to quality, delivery and environmental responsibility.', detail:'Energy and engineering development', image:'/images/solar.jpg', alt:'Solar panels in sunlight'},
 {label:'Our mission', icon:Target, title:'Supporting the needs of business.', text:'We aim to help customers define their energy requirements, coordinate supply and support the installation and maintenance of relevant equipment.', detail:'Customer-focused service delivery', image:'/images/engineering.jpg', alt:'Engineering team at an industrial construction site'},
 {label:'Our values', icon:ShieldCheck, title:'Responsibility in every engagement.', text:'Safety, quality of service, technical development and clear communication guide how we approach our work with customers and colleagues.', detail:'Safety · Quality · Service', image:'/images/arks-fuel-vehicles.webp', alt:'Arks Energy branded fuel delivery vehicles at the facility'},
] as const;

export function CompanyExplorer({showHeading=true,aboutPage=false}:{showHeading?:boolean;aboutPage?:boolean}) {
 const [active,setActive]=useState(0);
 const buttons=useRef<(HTMLButtonElement|null)[]>([]);
 const reduced=useReducedMotion();
 const item=perspectives[active];
 function navigate(e:React.KeyboardEvent<HTMLButtonElement>, i:number) {
   let next=i;
   if(e.key==='ArrowRight') next=(i+1)%perspectives.length;
   else if(e.key==='ArrowLeft') next=(i+perspectives.length-1)%perspectives.length;
   else if(e.key==='Home') next=0;
   else if(e.key==='End') next=perspectives.length-1;
   else return;
   e.preventDefault(); setActive(next); buttons.current[next]?.focus();
 }
 return <motion.div className="company-explorer"
   initial={reduced ? false : "rest"} whileInView="shown" viewport={{once:true,amount:.15}}
   variants={{rest:{},shown:{transition:{staggerChildren:reduced?0:.08}}}}>

  {showHeading && <motion.div className="explorer-heading"
    variants={{rest:{opacity:.65,y:22},shown:{opacity:1,y:0}}}
    transition={{duration:reduced?0:.6,ease:[.22,1,.36,1]}}>
    <Eyebrow>About Arks Energy</Eyebrow><h2>Built around the needs of industry.</h2>
  </motion.div>}
  <motion.div className="explorer-tabs" variants={{rest:{opacity:.7,y:14},shown:{opacity:1,y:0}}}
    transition={{duration:reduced?0:.5}} role="tablist" aria-label="Explore Arks Energy">
   {perspectives.map(({label,icon:Icon},i)=><motion.button whileHover={reduced?undefined:{y:-2}} whileTap={reduced?undefined:{scale:.97}} key={label} ref={el=>{buttons.current[i]=el}} type="button" role="tab" id={'company-tab-'+i} aria-selected={active===i} aria-controls="company-panel" tabIndex={active===i?0:-1} onKeyDown={e=>navigate(e,i)} onClick={()=>setActive(i)}>{active===i && <motion.span className="tab-highlight" layoutId="company-active-tab"
      transition={{type:'spring',stiffness:400,damping:34,duration:reduced?0:undefined}}/>}
      <span className="tab-content"><Icon size={18}/>{label}</span></motion.button>)}
  </motion.div>
  <motion.div variants={{rest:{opacity:.7,y:20},shown:{opacity:1,y:0}}} transition={{duration:reduced?0:.6,ease:[.22,1,.36,1]}} role="tabpanel" id="company-panel" aria-labelledby={'company-tab-'+active} tabIndex={0} className="explorer-panel">
   <AnimatePresence mode="wait" initial={false}>
    <motion.div key={active} className="explorer-visual" initial={{opacity:0,clipPath:reduced?'inset(0)':'inset(0 0 0 4%)'}} animate={{opacity:1,clipPath:'inset(0)'}} exit={{opacity:0}} transition={{duration:reduced?0:.32,ease:'easeOut'}}>
     <Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 45vw"/>
     <div className="explorer-visual-label"><span>0{active+1} / 0{perspectives.length}</span>{item.label}</div>
    </motion.div>
   </AnimatePresence>
   <AnimatePresence mode="wait" initial={false}>
   <motion.div className="explorer-copy" key={active}
     initial={{opacity:0,y:reduced?0:12}} animate={{opacity:1,y:0}}
     exit={{opacity:0,y:reduced?0:-6}} transition={{duration:reduced?0:.2}}>
    <span className="explorer-kicker">{item.detail}</span><h3>{item.title}</h3><p>{item.text}</p>
    <Link className="text-link" href={aboutPage?"/services":"/about"}>{aboutPage?"Explore our services":"Explore our company profile"} <ArrowRight size={17}/></Link>
  </motion.div>
 </AnimatePresence>
 </motion.div>
 </motion.div>;
}
