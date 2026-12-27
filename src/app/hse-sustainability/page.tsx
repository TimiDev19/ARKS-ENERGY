import Image from 'next/image';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { HseExplorer } from '@/components/HseExplorer';
import { HsePractices } from '@/components/HsePractices';
import { HeroMotion } from '@/components/HeroMotion';
import { ClosingCTA } from '@/components/Shared';
import { pageMetadata } from '@/lib/seo';

export const metadata=pageMetadata('HSE & Sustainability','Our commitments to health, safety and environmental responsibility.','/hse-sustainability');

export default function HSE(){
 return <>
  <section className="hse-page-hero">
   <Image src="/images/environment.jpg" alt="" fill priority sizes="100vw"/>
   <div className="hse-page-shade"/>
   <div className="container hse-page-hero-content"><HeroMotion>
    <div className="services-hero-kicker"><span/> Health · Safety · Environment</div>
    <h1>Responsibility in the field.</h1>
    <p>Explore our commitments to people, safe working practices and environmental care.</p>
    <a className="services-hero-link" href="#hse-pillars"><ArrowDown size={17}/> Explore our commitments</a>
   </HeroMotion></div>
  </section>
  <div id="hse-pillars"><HseExplorer/></div>
  <section className="section hse-practices-section"><div className="container hse-practices-grid">
   <div>
    <div className="directory-kicker"><span/> Policy in practice</div>
    <h2>Safe working practices.</h2>
    <p className="hse-practices-intro">Explore the responsibilities and reporting practices described in our published HSE policy.</p>
    <div className="hse-policy-card"><FileText size={22}/><div><h3>Published HSE policy</h3>
     <p>Read the company’s existing policy on the Arks Energy website.</p>
     <a className="text-link" href="https://www.arksenergy.com/our-hse/" target="_blank" rel="noreferrer">Read HSE policy <ArrowUpRight size={16}/></a>
    </div></div>
   </div>
   <HsePractices/>
  </div></section>
  <ClosingCTA/>
 </>;
}
