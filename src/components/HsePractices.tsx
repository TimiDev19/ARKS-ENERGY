'use client';
import { useId, useState } from 'react';
import { ShieldAlert, UsersRound, ClipboardCheck, Plus, Minus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const practices=[
 {title:'Hazard awareness',icon:ShieldAlert,text:'The published policy encourages employees to identify hazards, report unsafe conditions and share lessons from near misses.'},
 {title:'Management responsibility',icon:UsersRound,text:'Health, safety and environment are a line management responsibility. Management, supervisors and employees are expected to participate in safe working practices.'},
 {title:'Contractor practices',icon:ClipboardCheck,text:'Employees and subcontractors are expected to work in accordance with the company’s HSE policy at its work sites and premises.'},
];
export function HsePractices(){
 const [active,setActive]=useState<number|null>(0);
 const reduced=useReducedMotion();
 const id=useId();
 return <div className="hse-practices-list">
  {practices.map(({title,icon:Icon,text},i)=><div key={title} className={'hse-practice '+(active===i?'selected':'')}>
   <button type="button" aria-expanded={active===i} aria-controls={id+'-panel-'+i}
    onClick={()=>setActive(v=>v===i?null:i)}>
    <span className="hse-practice-icon"><Icon size={20}/></span><span>{title}</span>
    {active===i?<Minus size={17}/>:<Plus size={17}/>}
   </button>
   <AnimatePresence initial={false}>{active===i && <motion.div id={id+'-panel-'+i} className="hse-practice-body"
    initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}
    transition={{duration:reduced?0:.25}}><p>{text}</p></motion.div>}</AnimatePresence>
  </div>)}
 </div>;
}
