import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ServiceShowcase } from '@/components/ServiceShowcase';
export function Eyebrow({children}: {children: React.ReactNode}) { return <div className="eyebrow"><span/>{children}</div>; }
export function Action({href, children, secondary=false}: {href:string; children:React.ReactNode; secondary?:boolean}) {
  return <Link href={href} className={'action ' + (secondary?'secondary':'primary')}>{children}<ArrowUpRight size={17}/></Link>;
}
export function PageHero({label,title,description,image='/images/industrial.jpg'}: {label:string;title:string;description:string;image?:string}) {
  return <section className="page-hero"><Image src={image} alt="" fill sizes="100vw" priority/><div className="page-overlay"/><div className="container page-hero-content"><Eyebrow>{label}</Eyebrow><h1>{title}</h1><p>{description}</p></div></section>;
}
export function ServiceCards() {
  return <ServiceShowcase/>;
}
export function ClosingCTA() {
  return <section className="closing"><div className="container closing-inner"><div><Eyebrow>Start a conversation</Eyebrow><h2>Let’s discuss your energy needs.</h2><p>Tell us about your requirements and the team can help define the next step.</p></div><div className="cta-actions"><Action href="/request-a-quote">Request a Quote</Action><Action href="/contact" secondary>Contact Our Team</Action></div></div></section>;
}
