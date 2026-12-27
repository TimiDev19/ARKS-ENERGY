'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { projects } from '@/data/portfolio';
import { services } from '@/data/services';

const entries = projects.length
 ? projects.map(p=>({title:p.title,category:p.sector,description:p.description,image:p.image,alt:p.alt,href:'/projects/'+p.slug}))
 : services.map(s=>({title:s.title,category:'Business area',description:s.short,image:s.image,alt:s.alt,href:'/services/'+s.slug}));

export function PortfolioShowcase() {
 const [index,setIndex]=useState(0);
 const [playing,setPlaying]=useState(true);
 const [hovered,setHovered]=useState(false);
 const [focused,setFocused]=useState(false);
 const [visible,setVisible]=useState(true);
 const [direction,setDirection]=useState(1);
 const frame=useRef<HTMLDivElement>(null);
 const inView=useInView(frame,{amount:.3});
 const reduced=useReducedMotion();
 const cycling=playing && !reduced && inView && !hovered && !focused && visible && entries.length>1;
 const item=entries[index];
 useEffect(()=>{
   const update=()=>setVisible(!document.hidden);
   update();document.addEventListener('visibilitychange',update);
   return ()=>document.removeEventListener('visibilitychange',update);
 },[]);
 useEffect(()=>{
   if(!cycling)return;
   const timer=window.setTimeout(()=>{setDirection(1);setIndex(i=>(i+1)%entries.length);},7000);
   return ()=>window.clearTimeout(timer);
 },[cycling,index]);
 function select(i:number,step=1){setPlaying(false);setDirection(step);setIndex((i+entries.length)%entries.length);}
 return <div className="portfolio-showcase">
  <div className="portfolio-heading">
   <div><div className="portfolio-kicker"><span/> Projects & experience</div><h2>Portfolio highlights.</h2></div>
   <Link className="text-link" href="/projects">Visit the project portfolio <ArrowRight size={17}/></Link>
  </div>
  {!projects.length && <p className="portfolio-context">Explore the business areas behind our work. Approved project case studies will be added as they become available.</p>}
  <div className="deck-container" ref={frame} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}
   onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
   <div className="deck-stage">
    <div className="deck-sheet deck-sheet-back" aria-hidden="true"/>
    <div className="deck-sheet deck-sheet-middle" aria-hidden="true"/>
    <div className="deck-front">
     <AnimatePresence mode="wait" initial={false} custom={direction}>
      <motion.article key={item.href} custom={direction} className="portfolio-frame deck-card"
       variants={{
         enter:(dir:number)=>({rotateY:reduced?0:75*dir,opacity:reduced?1:0,scale:reduced?1:.97}),
         center:{rotateY:0,opacity:1,scale:1},
         exit:(dir:number)=>({rotateY:reduced?0:-65*dir,opacity:0,scale:reduced?1:.97})
       }}
       initial="enter" animate="center" exit="exit"
       transition={{duration:reduced?0:.42,ease:[.22,1,.36,1]}}>
       <div className="portfolio-photo">
        <Image src={item.image} alt={item.alt} fill sizes="(max-width: 800px) 100vw, 60vw"/>
        <div className="portfolio-photo-tag">{projects.length?'Project':'Sector preview'}</div>
       </div>
       <div className="portfolio-info">
        <div className="portfolio-count">{String(index+1).padStart(2,'0')} <span>/</span> {String(entries.length).padStart(2,'0')}</div>
        <span className="portfolio-category">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p>
        <Link className="text-link" href={item.href}>{projects.length?'View project':'Explore service'} <ArrowUpRight size={16}/></Link>
       </div>
      </motion.article>
     </AnimatePresence>
    </div>
   </div>
   <div className="deck-toolbar">
    <div className="portfolio-dots">{entries.map((e,i)=><button key={e.href} type="button" className={i===index?'current':''} aria-label={'Show '+e.title} aria-current={i===index?'true':undefined} onClick={()=>select(i,i<index?-1:1)}/>)}</div>
    <div className="portfolio-controls">
     <button type="button" onClick={()=>select(index-1,-1)} aria-label="Previous portfolio card"><ArrowLeft size={18}/></button>
     <button type="button" onClick={()=>select(index+1,1)} aria-label="Next portfolio card"><ArrowRight size={18}/></button>
     {!reduced && entries.length>1 && <button type="button" onClick={()=>setPlaying(v=>!v)} aria-label={playing?'Pause portfolio sequence':'Play portfolio sequence'}>{playing?<Pause size={16}/>:<Play size={16}/>}</button>}
    </div>
   </div>
  </div>
 </div>;
}
