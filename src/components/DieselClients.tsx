'use client';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { dieselClients } from '@/data/clients';

function ClientCard({client,index}:{client:typeof dieselClients[number];index:number}) {
 const reduced=useReducedMotion();
 return <motion.div className="client-logo-card"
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
