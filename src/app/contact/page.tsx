import { PageHero, Eyebrow } from '@/components/Shared';
import { EnquiryForm } from '@/components/EnquiryForm';
import { company } from '@/data/company';
import { pageMetadata } from '@/lib/seo';
export const metadata=pageMetadata('Contact','Contact the Arks Energy team in Lagos.','/contact');
export default function Contact(){return <><PageHero label="Contact" title="Talk to our team" description="For service enquiries and business conversations, get in touch with Arks Energy."/><section className="section"><div className="container form-layout"><div><Eyebrow>Enquiry form</Eyebrow><h2 style={{marginBottom:24}}>Send a message</h2><EnquiryForm kind="contact"/></div><aside className="aside"><h3>Contact details</h3><p>{company.address}</p><p><a className="text-link" href={'mailto:'+company.email}>{company.email}</a></p><p><a className="text-link" href="tel:+2348026669955">{company.phone}</a></p></aside></div></section></>}
