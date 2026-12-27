import { PageHero, Eyebrow, ClosingCTA } from '@/components/Shared';
import { pageMetadata } from '@/lib/seo';
import { CompanyExplorer } from '@/components/CompanyExplorer';
import { MapPin, Mail, Phone, Building2 } from 'lucide-react';
import { company } from '@/data/company';
export const metadata = pageMetadata('About Us','Learn about Arks Energy Limited and its approach to energy and engineering services.','/about');
export default function About() {
 return <><PageHero label="Company profile" title="About Arks Energy" description="An energy and engineering services company based in Lagos, Nigeria."/>
 <section className="section intro"><div className="container"><CompanyExplorer showHeading={false}/></div></section>
 <section className="section"><div className="container detail-grid"><div className="prose"><Eyebrow>Our company</Eyebrow><h2>Energy services with a practical focus.</h2><p>Arks Energy Limited was established to support petroleum supply, power solutions and telecommunications engineering needs.</p><p>Its business areas bring together fuel distribution, bulk transportation, solar installations and engineering support.</p><h2>Our ambition</h2><p>To grow as a dependable supplier of energy equipment and services, with attention to quality, delivery and environmental responsibility.</p><h2>Our mission</h2><p>To support customers with practical energy and engineering solutions and to keep improving the way services are delivered.</p><h2>Corporate philosophy</h2><p>Understand the requirement, plan the work and maintain a focus on safety and service quality throughout delivery.</p></div>
 <aside className="about-sidebar"><div className="aside corporate-profile">
 <Eyebrow>Corporate information</Eyebrow><h3>{company.name}</h3>
 <dl><div><dt><Building2 size={17}/> Registration</dt><dd> {company.registration} · Nigeria</dd></div>
 <div><dt><MapPin size={17}/> Office</dt><dd>{company.address}</dd></div>
 <div><dt><Mail size={17}/> Email</dt><dd><a href={'mailto:'+company.email}>{company.email}</a></dd></div>
 <div><dt><Phone size={17}/> Telephone</dt><dd><a href="tel:+2348026669955">{company.phone}</a></dd></div></dl>
 </div><div className="aside"><h3>Our values</h3><ul className="content-list">{['Safety and responsibility','Quality of service','Technical development','Customer focus'].map(v=><li key={v}>{v}</li>)}</ul></div></aside></div></section>
 <section className="section muted"><div className="container prose"><Eyebrow>People & organisation</Eyebrow><h2>Leadership and capabilities</h2><p>The company’s work spans procurement, distribution and technical service support. Current leadership biographies and approved portraits will be published following company review.</p></div></section><ClosingCTA/></>;
}
