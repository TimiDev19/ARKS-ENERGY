import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, MapPin, Mail, Phone, Building2 } from 'lucide-react';
import { ClosingCTA } from '@/components/Shared';
import { pageMetadata } from '@/lib/seo';
import { CompanyExplorer } from '@/components/CompanyExplorer';
import { AboutPrinciples } from '@/components/AboutPrinciples';
import { CeoDesk } from '@/components/CeoDesk';
import { HeroMotion } from '@/components/HeroMotion';
import { company } from '@/data/company';

export const metadata=pageMetadata('About Us','Learn about Arks Energy Limited and its approach to energy and engineering services.','/about');

export default function About(){
 return <>
  <section className="about-hero">
   <Image src="/images/engineering.jpg" alt="" fill priority sizes="100vw"/>
   <div className="about-hero-shade"/>
   <div className="container about-hero-content"><HeroMotion>
    <div className="services-hero-kicker"><span/> Company profile</div>
    <h1>About Arks Energy.</h1>
    <p>An energy and engineering services company based in Lagos, Nigeria.</p>
    <div className="about-hero-actions"><a className="contact-main-action" href="#company-overview">Explore the company <ArrowDown size={17}/></a>
     <Link className="contact-quote-action" href="/contact">Contact our team <ArrowUpRight size={17}/></Link></div>
   </HeroMotion></div>
  </section>
  <section id="company-overview" className="section intro"><div className="container">
   <CompanyExplorer aboutPage/>
  </div></section>
  <section className="section about-profile-section"><div className="container">
   <div className="about-profile-heading"><div className="directory-kicker"><span/> Our company</div>
    <h2>Energy services with a practical focus.</h2>
    <p>Arks Energy Limited supports petroleum supply, power solutions and telecommunications engineering. Its business areas bring together fuel distribution, bulk transportation, solar installations and engineering support.</p>
   </div>
   <AboutPrinciples/>
  </div></section>
  <section className="section about-information"><div className="container about-information-grid">
   <div><div className="directory-kicker"><span/> Corporate information</div>
    <h2>Company details.</h2><p>Find our registration and office contact information below.</p>
   </div>
   <div className="corporate-profile about-info-card">
    <h3>{company.name}</h3>
    <dl><div><dt><Building2 size={17}/> Registration</dt><dd>{company.registration} · Nigeria</dd></div>
     <div><dt><MapPin size={17}/> Office</dt><dd>{company.address}</dd></div>
     <div><dt><Mail size={17}/> Email</dt><dd><a href={'mailto:'+company.email}>{company.email}</a></dd></div>
     <div><dt><Phone size={17}/> Telephone</dt><dd><a href={'tel:'+company.phone.replace(/ /g,'')}>{company.phone}</a></dd></div></dl>
   </div>
  </div></section>
  <CeoDesk aboutPage/>
  <ClosingCTA/>
 </>;
}
