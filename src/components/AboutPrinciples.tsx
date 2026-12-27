'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { Compass, Target, ShieldCheck } from 'lucide-react';

const principles=[
 {title:'Our ambition',icon:Compass,text:'To grow as a dependable supplier of energy equipment and services, with attention to quality, delivery and environmental responsibility.'},
 {title:'Our mission',icon:Target,text:'To support customers with practical energy and engineering solutions and keep improving the way services are delivered.'},
 {title:'Our philosophy',icon:ShieldCheck,text:'Understand the requirement, plan the work and maintain a focus on safety and service quality throughout delivery.'},
];

export function AboutPrinciples(){
 const reduced=useReducedMotion();
 return <motion.div className="about-principles"
  initial={reduced?false:'rest'} whileInView="shown" viewport={{once:true,amount:.15}}
  variants={{rest:{},shown:{transition:{staggerChildren:reduced?0:.1}}}}>
  {principles.map(({title,icon:Icon,text},i)=><motion.article key={title}
   variants={{rest:{opacity:.7,y:18},shown:{opacity:1,y:0}}}
   transition={{duration:reduced?0:.6,ease:[.22,1,.36,1]}} whileHover={reduced?undefined:{y:-4}}>
   <div className="about-principle-top"><span className="about-principle-icon"><Icon size={23}/></span><span>0{i+1}</span></div>
   <h3>{title}</h3><p>{text}</p>
  </motion.article>)}
 </motion.div>;
}
