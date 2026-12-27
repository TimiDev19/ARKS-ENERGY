'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { services } from '@/data/services';

export function ServiceShowcase() {
 const reduced=useReducedMotion();
 return <motion.div className="service-grid service-showcase"
   initial={reduced?false:'rest'} whileInView="shown" viewport={{once:true,amount:.08}}
   variants={{rest:{},shown:{transition:{staggerChildren:reduced?0:.1}}}}>
  {services.map((s,i)=><motion.article className="service-card premium-service" key={s.slug}
    variants={{rest:{opacity:.7,y:24},shown:{opacity:1,y:0}}}
    transition={{duration:reduced?0:.65,ease:[.22,1,.36,1]}}
    whileHover={reduced?undefined:{y:-5}}>
   <Link href={'/services/'+s.slug} className="service-image" aria-label={'Explore '+s.title}>
    <motion.div className="service-photo-motion" whileHover={reduced?undefined:{scale:1.05}} transition={{duration:.65,ease:'easeOut'}}>
      <Image src={s.image} alt={s.alt} fill sizes="(max-width: 700px) 100vw, 50vw"/>
    </motion.div>
    <span className="service-index">0{i+1} <span>/</span> 0{services.length}</span>
    <span className="service-image-arrow" aria-hidden="true"><ArrowUpRight size={19}/></span>
   </Link>
   <div className="service-body"><div className="service-overline">Business capability</div><h3>{s.title}</h3><p>{s.short}</p>
     <Link className="text-link" href={'/services/'+s.slug}>Explore service <ArrowRight size={17}/></Link>
   </div>
  </motion.article>)}
 </motion.div>;
}
