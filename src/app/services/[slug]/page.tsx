import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, Compass, Layers } from 'lucide-react';
import { services } from '@/data/services';
import { ClosingCTA } from '@/components/Shared';
import { HeroMotion } from '@/components/HeroMotion';
import { UpstreamInvestment } from '@/components/UpstreamInvestment';
import { DieselClients } from '@/components/DieselClients';
import { ServiceCapabilities } from '@/components/ServiceCapabilities';
import { pageMetadata } from '@/lib/seo';

type Props = {params: Promise<{slug:string}>};
export function generateStaticParams(){return services.map(s=>({slug:s.slug}));}
export async function generateMetadata({params}:Props){
 const {slug}=await params; const item=services.find(s=>s.slug===slug);
 return item ? pageMetadata(item.title,item.short,'/services/'+slug) : {};
}
export default async function Service({params}:Props) {
 const {slug}=await params;
 const index=services.findIndex(s=>s.slug===slug);
 const s=services[index]; if(!s) notFound();
 const next=services[(index+1)%services.length];
 return <>
  <section className="service-detail-hero">
   <Image src={s.image} alt="" fill priority sizes="100vw"/>
   <div className="service-detail-shade"/>
   <div className="container service-detail-hero-inner">
    <HeroMotion>
     <Link className="service-back" href="/services"><ArrowLeft size={16}/> All services</Link>
     <div className="services-hero-kicker"><span/> Service capability</div>
     <h1>{s.title}</h1><p>{s.short}</p>
     <div className="service-detail-actions">
      <Link className="contact-main-action" href={'/request-a-quote?service='+slug}>Request a Quote <ArrowUpRight size={17}/></Link>
      <a className="contact-quote-action" href="#capabilities">Explore capabilities <ArrowRight size={17}/></a>
     </div>
    </HeroMotion>
   </div>
   <div className="service-hero-index" aria-hidden="true">0{index+1} <span>/</span> 0{services.length}</div>
  </section>
  <section className="section service-overview-section"><div className="container service-overview-grid">
   <div><div className="directory-kicker"><span/> Service overview</div><h2>About this service.</h2></div>
   <p className="service-overview-lead">{s.overview}</p>
  </div></section>
  <div id="capabilities">
   <section className="section directory-section"><div className="container">
    <div className="directory-heading"><div className="directory-kicker"><span/> Capabilities</div>
     <h2>Explore the scope.</h2><p>Select a capability to learn more.</p></div>
    <ServiceCapabilities slug={slug} items={s.capabilities}/>
   </div></section>
  </div>
  {slug==='oil-and-gas' && <><UpstreamInvestment/><DieselClients/></>}
  <section className="section service-context-section"><div className="container service-context-grid">
   <article><span className="service-context-icon"><Layers size={23}/></span><div className="directory-label">Applications</div><h2>Where it fits.</h2><p>{s.applications}</p></article>
   <article><span className="service-context-icon"><Compass size={23}/></span><div className="directory-label">Delivery approach</div><h2>Planning the scope.</h2><p>{s.approach}</p></article>
  </div></section>
  <section className="service-next"><div className="container service-next-inner">
   <div><div className="directory-kicker"><span/> Next service</div><h2>{next.title}</h2></div>
   <Link href={'/services/'+next.slug} className="text-link">Explore service <ArrowRight size={18}/></Link>
  </div></section>
  <ClosingCTA/>
 </>;
}
