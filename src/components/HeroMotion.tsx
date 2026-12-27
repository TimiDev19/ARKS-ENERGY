'use client';
import { motion, useReducedMotion } from 'framer-motion';
export function HeroMotion({children}:{children:React.ReactNode}) {
 const reduced=useReducedMotion();
 return <motion.div initial={reduced?false:{opacity:.8,y:8}} animate={{opacity:1,y:0}} transition={{duration:.5,ease:'easeOut'}}>{children}</motion.div>;
}
