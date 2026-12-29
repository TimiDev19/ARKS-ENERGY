import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import { UpstreamExplorer } from './UpstreamExplorer';

export function UpstreamInvestment({home=false}:{home?:boolean}) {
 return <section id={home?'upstream-investment':'upstream'} className="section upstream-feature">
  <div className="container">
   <div className="upstream-cover">
    <div className="upstream-cover-image">
     <Image src="/images/arks-storage-tankers.webp" alt="Arks Energy storage facility and branded tankers" fill sizes="(max-width: 800px) 100vw, 55vw"/>
    </div>
    <div className="upstream-cover-copy">
     <div className="upstream-kicker"><span/> Upstream investment</div>
     <h2>Oil Block Acquisition and Investment Facilitation</h2>
     <p>Connecting local and international investors with opportunities and industry stakeholders in Nigeria’s upstream oil and gas sector.</p>
     <div className="upstream-actions">
      <Link className="upstream-cta" href="/request-a-quote?service=oil-and-gas">Discuss an investment enquiry <ArrowUpRight size={17}/></Link>
      {home && <Link className="upstream-secondary" href="/services/oil-and-gas#upstream">Explore Oil &amp; Gas <ArrowUpRight size={16}/></Link>}
     </div>
    </div>
    <div className="upstream-image-caption"><Globe2 size={16}/> Nigeria · Oil &amp; Gas</div>
   </div>
   <div className="upstream-intro">
    <div><div className="upstream-kicker"><span/> Our capabilities</div><h3>Support across the investment process.</h3></div>
    <p>We support investors seeking to establish or expand their presence in the sector, working with qualified professionals and relevant regulatory authorities.</p>
   </div>
   <UpstreamExplorer/>
  </div>
 </section>;
}
