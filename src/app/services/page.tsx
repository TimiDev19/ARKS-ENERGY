import { PageHero, ServiceCards, ClosingCTA } from '@/components/Shared';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata('Services','Explore petroleum supply, renewable energy, logistics and engineering services.','/services');
export default function Services() {return <><PageHero label="Our capabilities" title="Energy & engineering services" description="Explore the business areas that support fuel supply, power systems and infrastructure."/><section className="section"><div className="container"><ServiceCards/></div></section><ClosingCTA/></>}
