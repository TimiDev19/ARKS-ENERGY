import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Action, Eyebrow, ServiceCards } from '@/components/Shared';
import { ContactShowcase } from '@/components/ContactShowcase';
import { HseExplorer } from '@/components/HseExplorer';
import { FuelDelivery } from '@/components/FuelDelivery';
import { UpstreamInvestment } from '@/components/UpstreamInvestment';
import { DieselClients } from '@/components/DieselClients';
import { PortfolioShowcase } from '@/components/PortfolioShowcase';
import { ApproachShowcase } from '@/components/ApproachShowcase';
import { CeoDesk } from '@/components/CeoDesk';
import { HeroBackdrop } from '@/components/HeroBackdrop';
import { HeroMotion } from '@/components/HeroMotion';
import { CompanyExplorer } from '@/components/CompanyExplorer';
import { services } from '@/data/services';
import { company } from '@/data/company';
import { siteUrl, pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata('Energy & Engineering Services','Explore petroleum supply, solar power, logistics and engineering support from Arks Energy Limited.','/');
export default function Home() {
  const organization = {'@context':'https://schema.org','@type':'Organization',name:company.name,url:siteUrl,email:company.email,telephone:company.phone,address:{'@type':'PostalAddress',streetAddress:'6 Association Close, Ikosi GRA, Magodo',addressLocality:'Lagos',addressCountry:'NG'}};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization).replace(/</g,'\\u003c')}}/>
    <section id="home" className="hero">
      <HeroBackdrop/>
      <div className="hero-overlay"/>
      <div className="container hero-content"><HeroMotion>
        <Eyebrow>ARKS ENERGY LIMITED</Eyebrow>
        <h1>Energy solutions.<br/>Engineered to deliver.</h1>
        <p>Petroleum supply, power solutions and engineering support for businesses in Nigeria.</p>
        <div className="hero-actions"><Action href="/services">Explore Our Capabilities</Action><Action href="/contact" secondary>Contact Our Team</Action></div>
      </HeroMotion></div>
      <div className="hero-glass" aria-label="Explore business areas">
        <div className="glass-top"><span className="live-dot"/> CAPABILITIES</div>
        <div className="glass-title">Energy in focus</div>
        <div className="glass-links">
          {services.map(service=><Link key={service.slug} href={'/services/'+service.slug}>{service.title} <ArrowUpRight size={15}/></Link>)}
        </div>
      </div>
      <div className="container hero-bottom"><a href="#about"><ArrowDown size={16}/> Scroll to explore</a></div>
    </section>
    <section id="about" className="section intro"><div className="container"><CompanyExplorer/></div></section>
    <CeoDesk/>
    <section id="services" className="section muted"><div className="container"><div className="section-heading"><div><Eyebrow>Our capabilities</Eyebrow><h2>Our business areas.</h2></div><Link className="text-link" href="/services">View all services <ArrowRight size={18}/></Link></div><ServiceCards/></div></section>
    <FuelDelivery/>
    <UpstreamInvestment home/>
    <ApproachShowcase/>
    <section id="projects" className="section portfolio-section"><div className="container"><PortfolioShowcase/></div></section>
    <DieselClients/>
    <HseExplorer home/>
    <ContactShowcase/>
  </>;
}
