'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { dieselClients } from '@/data/clients';

function ClientCard({client,index}:{client:typeof dieselClients[number];index:number}) {
 const reduced=useReducedMotion();
 const card=useRef<HTMLDivElement>(null);
 const x=useMotionValue(0);
 const y=useMotionValue(0);
 const rotateX=useSpring(useTransform(y,[-1,1],[7,-1]),{stiffness:220,damping:24});
 const rotateY=useSpring(useTransform(x,[-1,1],index%2===0?[-8,0]:[0,8]),{stiffness:220,damping:24});
 function move(e:React.PointerEvent<HTMLDivElement>){
  if(reduced || e.pointerType!=='mouse' || !card.current)return;
  const rect=card.current.getBoundingClientRect();
  x.set(((e.clientX-rect.left)/rect.width-.5)*2);
  y.set(((e.clientY-rect.top)/rect.height-.5)*2);
 }
 function reset(){x.set(0);y.set(0);}
 return <motion.div ref={card} className="client-logo-card" onPointerMove={move} onPointerLeave={reset}
  style={reduced?undefined:{rotateX,rotateY,transformPerspective:1000}}
  variants={{rest:{opacity:.55,y:28,scale:.97},shown:{opacity:1,y:0,scale:1}}}
  transition={{duration:reduced?0:.75,ease:[.22,1,.36,1]}}
  whileHover={reduced?undefined:{y:-6}}>
  <span className="client-card-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
  <motion.div className="client-logo-image"
   variants={{rest:{opacity:0,scale:.9},shown:{opacity:1,scale:1}}}
   transition={{duration:reduced?0:.7,delay:reduced?0:.12,ease:'easeOut'}}
   whileHover={reduced?undefined:{scale:1.04}}>
   <Image src={client.logo} alt="" fill sizes="(max-width: 800px) 40vw, 20vw"/>
  </motion.div>
  <motion.div className="client-card-name" variants={{rest:{opacity:.6},shown:{opacity:1}}}
   transition={{duration:reduced?0:.6,delay:reduced?0:.18}}>{client.name}</motion.div>
 </motion.div>;
}

export function DieselClients(){
 const reduced=useReducedMotion();
 return <section className="section diesel-clients client-gallery"><div className="container">
  <motion.div className="client-gallery-heading"
   initial={reduced?false:'rest'} whileInView="shown" viewport={{once:true,amount:.25}}
   variants={{rest:{},shown:{transition:{staggerChildren:reduced?0:.09}}}}>
   <motion.div variants={{rest:{opacity:.6,x:reduced?0:-12},shown:{opacity:1,x:0}}} className="directory-kicker">
    <motion.span style={{transformOrigin:'left'}} variants={{rest:{scaleX:0},shown:{scaleX:1}}} transition={{duration:reduced?0:.6}}/> Diesel supply
   </motion.div>
   <motion.h2 variants={{rest:{opacity:.65,y:reduced?0:16},shown:{opacity:1,y:0}}} transition={{duration:reduced?0:.7,ease:[.22,1,.36,1]}}>Our Past and Present Clients</motion.h2>
   <motion.p variants={{rest:{opacity:.65,y:reduced?0:12},shown:{opacity:1,y:0}}} transition={{duration:reduced?0:.6}}>Arks Energy Limited has executed diesel supply contracts for these organizations and maintains active contractual relationships with some of them.</motion.p>
  </motion.div>
  <motion.div className="client-logo-grid"
   initial={reduced?false:'rest'} whileInView="shown" viewport={{once:true,amount:.15}}
   variants={{rest:{},shown:{transition:{staggerChildren:reduced?0:.14}}}}>
   {dieselClients.map((client,i)=><ClientCard key={client.name} client={client} index={i}/>)}
  </motion.div>
 </div></section>;
}
