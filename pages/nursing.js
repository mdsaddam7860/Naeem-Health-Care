import { Users, HeartPulse, Clock, ShieldPlus, Syringe, Bandage, Utensils, Droplet, Activity, UserRound, Bed, Monitor, House, MessageCircle, Phone } from 'lucide-react';
import Layout from '../components/Layout';
import WaForm from '../components/WaForm';
import { Btn, Checks, Tiles, PageHead, Photo, Tel, Wa } from '../components/ui';
import { site } from '../data/site';

const nursing = [[Users, 'Male & Female Nursing Staff'], [HeartPulse, 'ICU Nursing Care'], [Clock, '12/24 Hours Nursing Care'], [ShieldPlus, 'Critical Patient Care'], [Syringe, 'IV / IM / SC Injection'], [Bandage, 'Wound & Bed Sore Dressing'], [Utensils, 'Ryle’s Tube / NG Tube Feeding'], [Droplet, 'Catheter Care'], [Activity, 'Vital Signs: BP, Pulse, SpO2, Temperature']];
const home = [[UserRound, 'Elderly Patient Care'], [Bed, 'Bedridden Patient Care'], [Bandage, 'Post-Operative Care'], [Monitor, 'Patient Monitoring'], [House, 'Home Nursing Services']];
const care = [[Syringe, 'Injections & IV drip', 'IV, IM and SC at home'], [Bandage, 'Wound dressing', 'Including bed sores'], [Activity, 'Vitals check', 'BP, pulse, SpO2, temperature'], [Clock, '12/24-hour care', 'ICU and critical patients']];

export default function Nursing() {
  return (
    <Layout page="nursing" title="Nursing and Home Care | N.H.C Patna" description="Home nursing and healthcare services in Phulwari Sharif, Patna. Request staff on WhatsApp.">
      <PageHead soft title="Trained Nursing & Home Healthcare at Your Doorstep"><p>Male and female nursing staff, from a single injection to 24-hour care.</p>
        <p className="actions"><Btn kind="wa" icon={MessageCircle} href="#book">Request nursing staff</Btn><Btn kind="outline" icon={Phone} href={`tel:+91${site.frontDesk}`}>Call front desk</Btn></p></PageHead>
      <section><div className="wrap"><h2>Nursing care services</h2><Tiles items={nursing} className="tiles wide" /></div></section>
      <section className="organic"><div className="wrap split"><Photo name="nursing" alt="N.H.C nursing staff with a patient" items={care} />
        <div><h2>Home healthcare services</h2><Tiles items={home} className="stack" /></div></div></section>
      <section><div className="wrap grid g2">
        <div className="card"><h2>Hospital coordination</h2><Checks items={['Specialist Doctor Consultation', 'Hospital Admission Assistance', 'Surgery Support', 'Emergency Coordination']} /></div>
        <div className="card"><h2>Equipment &amp; diagnostics support</h2><Checks items={['Ambulance', 'X-Ray', 'Dialysis Coordination', 'Oxygen Support / Concentrator', 'Hospital Bed', 'Wheelchair', 'Nebulizer', 'Medical Equipment']} /></div>
      </div></section>
      <section className="organic" id="book"><div className="wrap split top">
        <div><h2>Book nursing staff</h2><p>Tell us who needs care and when. We reply on WhatsApp to confirm staff, timing and charges.</p>
          <p>Front desk: <Tel n={site.frontDesk} /><br />Alternate WhatsApp: <Wa n={site.whatsappAlt} /></p>
          <p className="disclaimer">In a medical emergency, do not wait for a WhatsApp reply. Call 112 or 108, or go to the nearest hospital.</p></div>
        <WaForm kind="Nursing booking" services={['Nursing Care', 'ICU / Critical Care', '12/24 Hours Nursing', 'Injection / Dressing', 'Equipment']}
          buttons={[[site.frontDesk, `Send to ${site.frontDesk}`, 'wa'], [site.whatsappAlt, `Send to ${site.whatsappAlt}`, 'outline']]} />
      </div></section>
    </Layout>
  );
}
