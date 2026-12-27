'use client';
import { motion, useReducedMotion } from 'framer-motion';
export function Reveal({children, className = ''}: {children: React.ReactNode; className?: string}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced?false:{opacity:.85,y:10}} whileInView={reduced ? undefined : {opacity:1,y:0}} viewport={{once:true, amount:0.12}} transition={{duration:.45}}>{children}</motion.div>;
}
