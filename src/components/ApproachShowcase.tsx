'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ShieldCheck, Wrench, Handshake, Plus, Minus, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';

const commitments = [
 {title:'Safety first', icon:ShieldCheck, text:'We place health, safety and environmental responsibility at the centre of our work. We encourage hazard awareness and clear reporting throughout delivery.', image:'/images/engineering.jpg', alt:'Site personnel wearing protective equipment'},
 {title:'Technical care', icon:Wrench, text:'We aim to match equipment and service support to each assignment, from understanding site requirements to discussing installation and maintenance needs.', image:'/images/solar.jpg', alt:'Solar photovoltaic panels'},
 {title:'Service focus', icon:Handshake, text:'We value clear communication, practical planning and dependable delivery. Understanding the customer’s requirements is the starting point for each engagement.', image:'/images/arks-fuel-vehicles.webp', alt:'Arks Energy branded fuel delivery vehicles at the facility'},
] as const;

export function ApproachShowcase() {
 const [active,setActive]=useState(0);
 const [expanded,setExpanded]=useState(true);
 const reduced=useReducedMotion();
 const grid=useRef<HTMLDivElement>(null);
 const inView=useInView(grid,{amount:.35});
 const [playing,setPlaying]=useState(true);
 const [hovered,setHovered]=useState(false);
 const [focused,setFocused]=useState(false);
 const [pageVisible,setPageVisible]=useState(true);
 useEffect(()=>{
   const update=()=>setPageVisible(!document.hidden);
   update(); document.addEventListener('visibilitychange',update);
   return ()=>document.removeEventListener('visibilitychange',update);
 },[]);
 const cycling=playing && !reduced && inView && !hovered && !focused && pageVisible;
 useEffect(()=>{
   if(!cycling) return;
   const timer=window.setTimeout(()=>{
     setActive(i=>(i+1)%commitments.length);
     setExpanded(true);
   },6500);
   return ()=>window.clearTimeout(timer);
 },[cycling,active]);
 const current=commitments[active];
 return <section className="approach-feature section">
  <div className="container">
   <motion.div className="approach-heading" initial={reduced?false:{opacity:.7,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:reduced?0:.6,ease:[.22,1,.36,1]}}>
    <div className="approach-kicker"><span/> Our approach</div>
    <h2>Commitment in every engagement.</h2>
    <p>Explore the principles that guide how we work with our customers.</p>
    {!reduced && <button className="approach-playback" type="button" onClick={()=>setPlaying(v=>!v)} aria-label={playing?'Pause automatic sequence':'Play automatic sequence'}>
      {playing?<Pause size={15}/>:<Play size={15}/>} {playing?'Pause sequence':'Play sequence'}
    </button>}
   </motion.div>
   <div className="approach-grid" ref={grid}
    onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
    <motion.div className="approach-list" initial={reduced?false:'rest'} whileInView="shown" viewport={{once:true,amount:.15}} variants={{rest:{},shown:{transition:{staggerChildren:reduced?0:.09}}}}>
     {commitments.map(({title,icon:Icon,text},i)=><motion.div key={title} className={'approach-item '+(active===i?'selected':'')}
       onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}
       variants={{rest:{opacity:.7,y:15},shown:{opacity:1,y:0}}} transition={{duration:reduced?0:.45}}>
      <button type="button" aria-expanded={active===i && expanded} aria-controls={'approach-panel-'+i} onClick={()=>{setPlaying(false);if(active===i)setExpanded(v=>!v);else{setActive(i);setExpanded(true);}}}>
       <span className="approach-num">0{i+1}</span><span className="approach-icon"><Icon size={21}/></span>
       <span className="approach-title">{title}</span><span className="approach-expand">{active===i && expanded?<Minus size={17}/>:<Plus size={17}/>}</span>
      </button>
      {active===i && cycling && expanded && <motion.div key={'progress-'+active} className="approach-progress" aria-hidden="true"
        initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:6.5,ease:'linear'}}/>}
      <AnimatePresence initial={false}>{active===i && expanded && <motion.div id={'approach-panel-'+i} className="approach-description"
       initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:reduced?0:.3}}>
        <p>{text}</p>
      </motion.div>}</AnimatePresence>
     </motion.div>)}
    </motion.div>
    <div className="approach-image">
     <AnimatePresence initial={false}>
      <motion.div className="approach-image-layer" key={active} initial={{opacity:0,scale:reduced?1:1.04}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:reduced?0:.6}}>
       <Image src={current.image} alt={current.alt} fill sizes="(max-width: 800px) 100vw, 45vw"/>
      </motion.div>
     </AnimatePresence>
     <div className="approach-image-caption"><span>0{active+1} / 0{commitments.length}</span><strong>{current.title}</strong></div>
    </div>
   </div>
  </div>
 </section>;
}
