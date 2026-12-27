import { PageHero } from '@/components/Shared';
import { company } from '@/data/company';
export const metadata={title:'Privacy Policy'};
export default function Privacy(){return <><PageHero label="Legal" title="Privacy information" description="How information submitted through this website is used."/><section className="section"><div className="container prose"><h2>Enquiries</h2><p>Information you submit is used to respond to your enquiry and assess your service requirements. Avoid including sensitive personal information in your message.</p><h2>Questions</h2><p>For privacy questions, contact <a className="text-link" href={'mailto:'+company.email}>{company.email}</a>.</p></div></section></>}
