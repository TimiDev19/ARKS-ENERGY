import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { HeroMotion } from '@/components/HeroMotion';
import { ServiceDirectory } from '@/components/ServiceDirectory';
import { ClosingCTA } from '@/components/Shared';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('Services','Explore petroleum supply, renewable energy, logistics and engineering services.','/services');
export default function Services() {
 return <>
  <section className="services-hero">
   <Image src="/images/arks-storage-tankers.webp" alt="" fill priority sizes="100vw"/>
   <div className="services-hero-shade"/>
   <div className="container services-hero-content"><HeroMotion>
    <div className="services-hero-kicker"><span/> Our capabilities</div>
    <h1>Energy & engineering services.</h1>
    <p>Explore the business areas supporting fuel supply, power systems and infrastructure in Nigeria.</p>
    <a className="services-hero-link" href="#service-directory"><ArrowDown size={17}/> Explore capabilities</a>
   </HeroMotion></div>
  </section>
  <div id="service-directory"><ServiceDirectory/></div>
  <ClosingCTA/>
 </>;
}
