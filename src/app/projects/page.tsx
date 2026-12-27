import Link from 'next/link';
import { PageHero, ClosingCTA } from '@/components/Shared';
import { projects } from '@/data/portfolio';
import { pageMetadata } from '@/lib/seo';
import { ProjectFilter } from '@/components/ProjectFilter';
export const metadata=pageMetadata('Projects','Explore approved Arks Energy project experience.','/projects');
export default function Projects(){return <><PageHero label="Experience" title="Project portfolio" description="A record of approved project experience across our business areas." image="/images/engineering.jpg"/><section className="section"><div className="container">{projects.length ? <ProjectFilter projects={projects}/> : <div className="empty"><h2>Portfolio updates</h2><p>No approved project case studies are currently available online. Contact the team to discuss relevant experience.</p><Link className="text-link" href="/contact">Contact our team</Link></div>}</div></section><ClosingCTA/></>}
