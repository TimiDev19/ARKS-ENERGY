import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';
import { services } from '@/data/services';
import { projects } from '@/data/portfolio';
export default function sitemap():MetadataRoute.Sitemap{
 const paths=['/','/about','/services','/projects','/hse-sustainability','/contact','/request-a-quote','/privacy','/terms',...services.map(s=>'/services/'+s.slug),...projects.map(p=>'/projects/'+p.slug)];
 return paths.map(path=>({url:siteUrl+path}));
}
