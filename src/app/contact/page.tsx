import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { EnquiryForm } from '@/components/EnquiryForm';
import { ContactDetails } from '@/components/ContactDetails';
import { HeroMotion } from '@/components/HeroMotion';
import { pageMetadata } from '@/lib/seo';

export const metadata=pageMetadata('Contact','Contact the Arks Energy team in Lagos.','/contact');

export default function Contact(){
 return <>
  <section className="services-hero contact-page-hero">
   <Image src="/images/engineering.jpg" alt="" fill priority sizes="100vw"/>
   <div className="services-hero-shade"/>
   <div className="container services-hero-content"><HeroMotion>
    <div className="services-hero-kicker"><span/> Contact Arks Energy</div>
    <h1>Talk to our team.</h1>
    <p>For service enquiries and business conversations, connect with our team in Lagos.</p>
    <a className="services-hero-link" href="#enquiry"><ArrowDown size={17}/> Send an enquiry</a>
   </HeroMotion></div>
  </section>
  <section id="enquiry" className="section contact-page-section"><div className="container contact-page-layout">
   <div className="contact-form-card">
    <div className="directory-kicker"><span/> Enquiry form</div>
    <h2>Send a message</h2>
    <p className="contact-form-intro">Tell us a little about yourself and what you need.</p>
    <div className="contact-form-fields"><EnquiryForm kind="contact"/></div>
   </div>
   <ContactDetails/>
  </div></section>
  <div className="contact-page-footer"><div className="container">
   <p>Explore our energy and engineering capabilities.</p>
   <Link className="text-link" href="/services">View services <ArrowUpRight size={17}/></Link>
  </div></div>
 </>;
}
