import { notFound } from 'next/navigation';
import { projects } from '@/data/portfolio';
import { PageHero, ClosingCTA } from '@/components/Shared';
import { pageMetadata } from '@/lib/seo';
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props){const {slug}=await params; const item=projects.find(p=>p.slug===slug); return item?pageMetadata(item.title,item.description,'/projects/'+slug):{};}
export default async function Project({params}:Props){const {slug}=await params;const p=projects.find(p=>p.slug===slug);if(!p)notFound();return <><PageHero label={p.sector} title={p.title} description={p.description} image={p.image}/><section className="section"><div className="container prose">{p.location&&<p>Location · {p.location}</p>}<h2>Scope of work</h2><p>{p.scope}</p>{p.outcome&&<><h2>Outcomes</h2><p>{p.outcome}</p></>}</div></section><ClosingCTA/></>}
