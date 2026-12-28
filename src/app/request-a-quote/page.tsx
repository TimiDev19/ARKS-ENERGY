import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { HeroMotion } from '@/components/HeroMotion';
import { QuoteWorkspace } from '@/components/QuoteWorkspace';
import { pageMetadata } from '@/lib/seo';

export const metadata=pageMetadata('Request a Quote','Share your energy, logistics or engineering requirements with Arks Energy.','/request-a-quote');

export default async function Quote({searchParams}:{searchParams:Promise<{service?:string}>}){
 const {service}=await searchParams;
 return <>
  <section className="quote-hero">
   <Image src="/images/arks-fuel-vehicles.webp" alt="" fill priority sizes="100vw"/>
   <div className="quote-hero-shade"/>
   <div className="container quote-hero-content"><HeroMotion>
    <div className="services-hero-kicker"><span/> Business enquiries</div>
    <h1>Request a quote.</h1>
    <p>Share your requirements so our team can discuss the scope with you.</p>
    <a href="#quote-request" className="services-hero-link"><ArrowDown size={17}/> Start your request</a>
   </HeroMotion></div>
  </section>
  <QuoteWorkspace service={service}/>
 </>;
}
