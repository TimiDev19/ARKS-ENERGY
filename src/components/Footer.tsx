import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { company, navigation } from '@/data/company';
import { services } from '@/data/services';
export function Footer() {
  return <footer className="footer"><div className="container">
    <div className="footer-grid">
      <div><div className="footer-logo"><Image src="/images/arks-logo.png" alt="Arks Energy Limited" width={144} height={60}/></div><p>Petroleum supply, power solutions and engineering support for businesses in Nigeria.</p></div>
      <div><h3>Company</h3>{navigation.map(([label,href]) => <Link key={href} href={href}>{label}</Link>)}</div>
      <div><h3>Capabilities</h3>{services.map(s => <Link key={s.slug} href={'/services/'+s.slug}>{s.title}</Link>)}</div>
      <div><h3>Get in touch</h3><p className="contact-line"><MapPin size={17}/>{company.address}</p><a className="contact-line" href={'mailto:'+company.email}><Mail size={17}/>{company.email}</a><a className="contact-line" href="tel:+2348026669955"><Phone size={17}/>{company.phone}</a><Link href="/request-a-quote" className="footer-cta">Request a Quote <ArrowUpRight size={15}/></Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Arks Energy Limited</span><div><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms and Conditions</Link></div></div>
  </div></footer>;
}
