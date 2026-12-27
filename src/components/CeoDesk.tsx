'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, UserRound } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { ceo } from '@/data/leadership';

export function CeoDesk({aboutPage=false}:{aboutPage?:boolean}) {
 const reduced=useReducedMotion();
 return <section id="ceos-desk" className="ceo-prestige">
  <div className="container prestige-inner">
   <div className="prestige-heading"><span className="prestige-rule"/><span>LEADERSHIP PERSPECTIVE</span><span className="prestige-rule"/></div>
   <motion.div className="prestige-grid" initial={reduced?false:{opacity:.8,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:reduced?0:.7,ease:[.22,1,.36,1]}}>
    <div className="prestige-portrait">
     <div className="portrait-frame">
      {ceo.portrait ? <Image src={ceo.portrait} alt={'Portrait of '+ceo.name} fill sizes="(max-width: 700px) 100vw, 40vw"/> :
       <div className="prestige-placeholder"><div className="portrait-medallion"><UserRound size={52} strokeWidth={1}/></div><span>Portrait pending approval</span></div>}
     </div>
     <div className="portrait-index"><span>ARKS ENERGY</span><span>LEADERSHIP</span></div>
    </div>
    <div className="prestige-message">
     <div className="prestige-overline"><span/> A MESSAGE FROM THE CEO</div>
     <h2>CEO’s Desk</h2>
     <div className="prestige-quote" aria-hidden="true">“</div>
     <div className="prestige-text">{ceo.message.map(p=><p key={p}>{p}</p>)}</div>
     <div className="prestige-signature"><span className="signature-rule"/><strong>{ceo.name}</strong><span>{ceo.role}</span></div>
     {!ceo.approved && <span className="prestige-draft">Draft message · Pending approval</span>}
     <Link className="prestige-link" href={aboutPage?"/contact":"/about"}>{aboutPage?"Contact our team":"Discover Arks Energy"} <ArrowUpRight size={17}/></Link>
    </div>
   </motion.div>
  </div>
 </section>;
}
