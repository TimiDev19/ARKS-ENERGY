import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { services } from '@/data/services';
import { Action, ClosingCTA, Eyebrow, PageHero } from '@/components/Shared';
import { pageMetadata } from '@/lib/seo';
type Props = {params: Promise<{slug:string}>};
export function generateStaticParams(){return services.map(s=>({slug:s.slug}));}
export async function generateMetadata({params}:Props){const {slug}=await params; const item=services.find(s=>s.slug===slug); return item ? pageMetadata(item.title,item.short,'/services/'+slug) : {};}
export default async function Service({params}:Props) {
 const {slug}=await params; const s=services.find(s=>s.slug===slug); if(!s) notFound();
 return <><PageHero label="Service capability" title={s.title} description={s.short} image={s.image}/>
 <section className="section"><div className={"container detail-grid service-detail detail-"+slug}><div className="prose"><Link className="text-link" href="/services"><ArrowLeft size={16}/> All services</Link><h2>Overview</h2><p className="lead">{s.overview}</p><h2>Capabilities</h2><ul className="capability-list">{s.capabilities.map(c=><li key={c}>{c}</li>)}</ul><div className="detail-photo"><Image src={s.image} alt={s.alt} fill sizes="(max-width: 600px) 100vw, 60vw"/></div><h2>Applications</h2><p>{s.applications}</p><h2>Delivery approach</h2><p>{s.approach}</p></div>
 <aside className="aside"><Eyebrow>Business enquiries</Eyebrow><h3>Discuss this service</h3><p>Share your requirements with the team to begin a scope discussion.</p><Action href={'/request-a-quote?service='+s.slug}>Request a Quote</Action></aside></div></section><ClosingCTA/></>;
}
