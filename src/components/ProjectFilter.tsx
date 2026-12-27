'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/data/portfolio';
export function ProjectFilter({projects}:{projects:Project[]}) {
 const [sector,setSector]=useState('All'); const sectors=['All',...new Set(projects.map(p=>p.sector))];
 return <><label>Filter by sector <select value={sector} onChange={e=>setSector(e.target.value)}>{sectors.map(s=><option key={s}>{s}</option>)}</select></label><div className="service-grid">{projects.filter(p=>sector==='All'||p.sector===sector).map(p=><article className="service-card" key={p.slug}><Link href={'/projects/'+p.slug} className="service-image"><Image src={p.image} alt={p.alt} fill sizes="50vw"/></Link><div className="service-body"><h3>{p.title}</h3><p>{p.description}</p><Link className="text-link" href={'/projects/'+p.slug}>View project</Link></div></article>)}</div></>;
}
