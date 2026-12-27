'use client';
import { useId, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HeartPulse, ShieldCheck, Leaf, Sun, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const pillars = [
 {label:'Health',icon:HeartPulse,title:'People’s wellbeing',description:'Our published HSE policy calls for a healthy working environment for employees and others involved in operations.',points:['Support awareness of workplace health','Consider the wellbeing of personnel'],image:'/images/engineering.jpg',alt:'Personnel in protective equipment at a construction site'},
 {label:'Safety',icon:ShieldCheck,title:'Safety in every activity',description:'Management, supervisors and employees share responsibility for identifying hazards and reporting unsafe conditions and near misses.',points:['Encourage hazard and near-miss reporting','Include contractors in safe working practices'],image:'/images/industrial.jpg',alt:'Industrial infrastructure and processing equipment'},
 {label:'Environment',icon:Leaf,title:'Environmental responsibility',description:'We aim to consider environmental impacts when planning and carrying out work, with attention to responsible resource use.',points:['Consider impacts during work planning','Support responsible use of resources'],image:'/images/environment.jpg',alt:'Aerial view of a green forest'},
 {label:'Sustainability',icon:Sun,title:'A longer-term perspective',description:'Our business interests include solar power solutions and maintenance support, alongside petroleum supply and engineering services.',points:['Explore renewable power applications','Support maintenance of solar systems'],image:'/images/solar.jpg',alt:'Solar panels in sunlight'},
] as const;

export function HseExplorer({home=false}:{home?:boolean}) {
 const [active,setActive]=useState(0);
 const buttons=useRef<(HTMLButtonElement|null)[]>([]);
 const id=useId();
 const reduced=useReducedMotion();
 const item=pillars[active];
 function select(i:number,focus=false) {
   const next=(i+pillars.length)%pillars.length;
   setActive(next); if(focus)buttons.current[next]?.focus();
 }
 function key(e:React.KeyboardEvent<HTMLButtonElement>,i:number){
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'||e.key==='Home'||e.key==='End'){
     e.preventDefault();select(e.key==='Home'?0:e.key==='End'?pillars.length-1:i+(e.key==='ArrowRight'?1:-1),true);
   }
 }
 return <section id={home?'hse':undefined} className="hse-explorer section">
  <div className="container">
   <motion.div className="hse-heading" initial={reduced?false:{opacity:.75,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:reduced?0:.6}}>
    <div><div className="hse-kicker"><span/> HSE & Sustainability</div><h2>Responsibility at every stage.</h2></div>
    <p>Explore our commitments to health, safety and environmental care.</p>
   </motion.div>
   <div className="hse-tabs" role="tablist" aria-label="HSE and sustainability pillars">
    {pillars.map(({label,icon:Icon},i)=><button key={label} type="button" role="tab"
      id={id+'-tab-'+i} ref={el=>{buttons.current[i]=el}} aria-selected={active===i}
      aria-controls={id+'-panel'} tabIndex={active===i?0:-1} onClick={()=>select(i)} onKeyDown={e=>key(e,i)}>
      <Icon size={20}/><span>{label}</span>
     </button>)}
   </div>
   <div className="hse-panel" role="tabpanel" id={id+'-panel'} aria-labelledby={id+'-tab-'+active} tabIndex={0}>
    <div className="hse-visual">
     <AnimatePresence initial={false}>
      <motion.div key={item.label} className="hse-image-layer" initial={{opacity:0,scale:reduced?1:1.04}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:reduced?0:.55}}>
       <Image src={item.image} alt={item.alt} fill sizes="(max-width: 800px) 100vw, 55vw"/>
      </motion.div>
     </AnimatePresence>
     <div className="hse-visual-label"><span>0{active+1} / 0{pillars.length}</span><strong>{item.label}</strong></div>
    </div>
    <div className="hse-copy">
     <AnimatePresence initial={false} mode="wait">
      <motion.div key={item.label} initial={{opacity:0,y:reduced?0:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.22}}>
       <span className="hse-category">Our commitment</span><h3>{item.title}</h3><p>{item.description}</p>
       <ul>{item.points.map(point=><li key={point}><ShieldCheck size={16}/>{point}</li>)}</ul>
      </motion.div>
     </AnimatePresence>
     <div className="hse-controls"><button type="button" onClick={()=>select(active-1)} aria-label="Previous HSE pillar"><ArrowLeft size={17}/></button>
      <button type="button" onClick={()=>select(active+1)} aria-label="Next HSE pillar"><ArrowRight size={17}/></button></div>
    </div>
   </div>
   {home && <Link className="text-link hse-link" href="/hse-sustainability">Explore HSE & Sustainability <ArrowUpRight size={17}/></Link>}
  </div>
 </section>;
}
