'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { homeSections, navigation } from '@/data/company';
export function Header() {
  const path = usePathname();
  const [section, setSection] = useState('home');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close);
  }, []);
  useEffect(() => {
    if (path !== '/') return;
    const updateSection = () => {
      let current = 'home';
      for (const [, id] of homeSections) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 150) current = id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) current = 'contact';
      setSection(current);
    };
    updateSection();
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('hashchange', updateSection);
    return () => { window.removeEventListener('scroll', updateSection); window.removeEventListener('hashchange', updateSection); };
  }, [path]);
  const isActive = (id: string, href: string) => path === '/' ? section === id : href !== '/' && (path === href || path.startsWith(href + '/'));
  return <motion.header
    className={'header ' + (scrolled ? 'scrolled' : '')}
    initial={reduced ? false : { opacity: 0, y: -18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
    transformTemplate={(_, generated) => 'translateX(-50%) ' + generated}
  >
    <div className="header-inner">
      <Link href="/" className="brand" aria-label="Arks Energy home" onClick={() => setOpen(false)}><Image src="/images/arks-logo.png" alt="Arks Energy Limited" width={142} height={59} priority/></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{homeSections.map(([label, id], i) => {
        const active = isActive(id, navigation[i][1]);
        return <Link key={id} href={'/#'+id} className={active?'active':''} aria-current={active?'location':undefined}>{label}</Link>;
      })}</nav>
      <Link className="quote-nav" href="/request-a-quote">Request a Quote <ArrowUpRight size={16}/></Link>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
    <AnimatePresence>{open && <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={{opacity:0,y:reduced?0:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-8}} transition={{duration:.18}}>
      {homeSections.map(([label,id],i) => <Link key={id} href={'/#'+id} className={isActive(id,navigation[i][1])?'active':''} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link href="/request-a-quote" onClick={() => setOpen(false)}>Request a Quote <ArrowUpRight size={16}/></Link>
    </motion.nav>}</AnimatePresence>
  </motion.header>;
}
