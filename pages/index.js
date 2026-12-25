import { TestTubes, Syringe, ClipboardList, FileCheck, Clock, House, FileText, Droplet, Bandage, Activity, MessageCircle, Thermometer, Pill, HeartPulse, ShieldPlus, Droplets, UserRound, Venus, Mars, Flower2, Ambulance, ScanLine, Wind, Bed, Accessibility, Cylinder, CloudFog, BriefcaseMedical } from 'lucide-react';
import Layout from '../components/Layout';
import { A, Btn, Checks, Tiles, Partners, Photo, Deals, Disclaimer } from '../components/ui';
import { site, asset, photos, wa, bookUrl } from '../data/site';
import rates from '../data/rates.json';

const needs = [['fever', 'Fever', Thermometer], ['diabetes', 'Diabetes', Droplet], ['thyroid', 'Thyroid', Activity], ['vitamins', 'Vitamins', Pill], ['heart', 'Heart', HeartPulse], ['liver', 'Liver', ShieldPlus], ['kidney', 'Kidney', Droplets], ['fullbody', 'Full body', UserRound], ['women', 'Women', Venus], ['men', 'Men', Mars], ['allergy', 'Allergy', Flower2]];

// runs at build time, so the home page only ships the few items it shows
export function getStaticProps() {
  const pick = (list) => list.map(([code, title]) => [title, rates.find((r) => r.code === code)]);
  return {
    props: {
      tests: pick([['H6', 'CBC / Hemogram'], ['LIPID', 'Lipid profile'], ['LFT', 'Liver function (LFT)'], ['KIDPRO', 'Kidney profile'], ['HBA1CWG', 'HbA1c'], ['ULTRATFT', 'Thyroid (T3, T4, TSH)'], ['VITDC', 'Vitamin D'], ['CUA', 'Complete urine analysis']]),
      packs: pick([['AARMINI', 'Aarogyam Mini'], ['DRFBCB', 'Full body checkup, basic'], ['EXFBC', 'Executive full body checkup'], ['SUPERHP', 'Super healthy package']]),
      counts: Object.fromEntries(needs.map(([k]) => [k, rates.filter((r) => r.cats.includes(k)).length])),
    },
  };
}

const help = [
  [TestTubes, 'Blood & Urine Tests', 'Routine tests, LFT/KFT, thyroid, diabetes and vitamins.', 'tests', 'See tests and prices'],
  [Syringe, 'Home Nursing Care', 'Male and female staff for injections, IV drip, catheter, NG tube and wound dressing.', 'nursing', 'See nursing services'],
  [ClipboardList, 'Health Checkup Packages', 'Grouped checkups for adults, seniors and women.', 'packages', 'Compare packages'],
  [FileCheck, 'Reports & Hospital Coordination', 'PDF reports, plus help with specialist doctors and hospital admission.', 'reports', 'How reports work'],
];
const services = [[Ambulance, 'Ambulance'], [ScanLine, 'X-Ray'], [HeartPulse, 'ICU & Critical Care Support'], [Droplets, 'Dialysis Coordination'], [Wind, 'Oxygen Support'], [Bed, 'Hospital Bed'], [Accessibility, 'Wheelchair'], [Cylinder, 'Oxygen Concentrator'], [CloudFog, 'Nebulizer'], [BriefcaseMedical, 'Medical Equipment']];
const care = [[Syringe, 'Injections & IV drip', 'IV, IM and SC at home'], [Bandage, 'Wound dressing', 'Including bed sores'], [Activity, 'Vitals check', 'BP, pulse, SpO2, temperature'], [Clock, '12/24-hour care', 'ICU and critical patients']];
const faq = [['Do I need to fast?', 'Some tests need 8–12 hours of fasting. Plain water is fine. Ask us when you book.'], ['When will I get my report?', 'Routine blood tests: same day by 8 pm. Thyroid, vitamins and HbA1c: next day. Urine culture: 48–72 hours. Partner lab tests: told at booking.'], ['Can you collect the sample from home?', 'Yes, within 10 km, from 7 am.'], ['How can I pay?', 'UPI, card or cash.'], ['Do you have female nursing staff?', 'Yes, both male and female nursing staff are available.']];

export default function Home({ tests, packs, counts }) {
  const nursing = wa('Hello NHC, I have a nursing care enquiry.');
  return (
    <Layout page="" title="Naeem Health Care Diagnostic Centre (N.H.C), Phulwari Sharif, Patna" description="Blood tests, home sample collection and home nursing care in Phulwari Sharif, Patna.">
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>Blood tests &amp; home nursing care, without the long wait.</h1>
            <p className="lead">Walk in from 7 am, book home sample collection, or request trained male/female nursing staff at home. Clear prices and reports on WhatsApp or email.</p>
            <p className="actions"><Btn href={bookUrl}>Book Home Collection / Nursing</Btn><A to="tests" className="btn btn-ghost">Tests &amp; Prices</A></p>
            <p className="tag">Your Health, Our Priority<br /><span lang="hi" className="hi">सही जांच, बेहतर इलाज, स्वस्थ परिवार</span></p>
          </div>
          <div className="hero-media">
            {photos.hero ? <img className="photo" src={asset(photos.hero)} alt="Home sample collection by N.H.C staff" /> : <div className="logo-panel"><img src={asset('assets/logo.png')} alt="N.H.C logo" /></div>}
            <p className="float f1"><Droplet className="ic" /><span><b>FREE sugar test</b>Every Sunday</span></p>
            <p className="float f2"><FileCheck className="ic" /><span><b>PDF report</b>On WhatsApp</span></p>
          </div>
        </div>
        <div className="wrap"><ul className="trust">
          <li><Clock className="ic" /><span><b>From 7 am</b>7 days a week</span></li>
          <li><House className="ic" /><span><b>Home Collection &amp; Nursing</b>Within 10 km, Phulwari Sharif &amp; nearby</span></li>
          <li><FileText className="ic" /><span><b>Reports Online</b>PDF via WhatsApp or email</span></li>
        </ul></div>
      </section>
      <section className="band-partners"><div className="wrap"><h2 className="h-small">Authorised collection partners</h2><Partners />
        <p className="callout"><span>Authorised Collection Services Available</span><strong>Every Sunday FREE Blood Sugar Test</strong></p></div></section>
      <section className="tight"><div className="wrap"><h2>Find a test by health need</h2>
        <div className="needs">{needs.map(([key, label, Icon], n) => (
          <A key={key} to="tests" hash={`#${key}`} className={`need n${n % 6}`}><span><Icon className="ic" aria-hidden="true" /></span><b>{label}</b><small>{counts[key]} tests and packages</small></A>
        ))}</div></div></section>
      <section className="deals"><div className="wrap"><h2>Often booked tests</h2><Deals items={tests} />
        <p className="actions"><A to="tests" hash="#general" className="btn btn-navy">See all tests</A></p></div></section>
      <section><div className="wrap"><h2>How we help</h2><div className="grid g2">{help.map(([Icon, title, text, to, more]) => (
        <A key={title} to={to} className="card help"><Icon className="ic big" aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p><span className="more">{more}</span></div></A>
      ))}</div></div></section>
      <section className="organic"><div className="wrap split"><Photo name="homecare" alt="N.H.C nurse caring for a patient at home" items={care} />
        <div><h2>Careful, clean and quick care at home</h2>
          <Checks items={['Single-use sealed needles and tubes; your sample is labelled in front of you', '12/24-hour ICU and critical patient nursing care', 'Ryle’s tube/NG feeding, catheter care, IV/IM/SC injections', 'BP, SpO2 and vital signs monitoring', 'Care for elderly, bedridden and post-operative patients', 'Pay by UPI, card or cash']} />
          <p className="actions"><Btn kind="wa" icon={MessageCircle} href={nursing}>Nursing care enquiry</Btn></p></div></div></section>
      <section><div className="wrap"><h2>Three steps, start to report</h2><ol className="steps">
        <li><h3>Book</h3><p>Call, WhatsApp or send a photo of your prescription.</p></li>
        <li><h3>We collect or visit</h3><p>A phlebotomist or nurse arrives at your chosen time.</p></li>
        <li><h3>Get your report and care</h3><p>PDF report on WhatsApp or email, with ongoing nursing support if you need it.</p></li>
      </ol></div></section>
      <section className="tight"><div className="wrap"><h2>Also available</h2><Tiles items={services} /></div></section>
      <section className="deals"><div className="wrap"><h2>Popular health packages</h2><Deals items={packs} />
        <p className="actions"><A to="tests" hash="#packages" className="btn btn-navy">See all packages</A></p></div></section>
      <section className="rx"><div className="wrap"><div><h2>Have a prescription?</h2><p>Send a photo on WhatsApp. We will reply with the tests, price and preparation.</p></div>
        <Btn kind="light" icon={MessageCircle} href={wa('Hello NHC, I am sending my prescription.')}>Send prescription</Btn></div></section>
      <section><div className="wrap narrow"><h2>Common questions</h2>{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
      <section className="dark"><div className="wrap grid g3">
        <div><h2>Collection &amp; nursing hours</h2><p>Mon–Sat: 7 am – 8 pm<br />Sunday: 7 am – 12 noon<br />Home collection and nursing from 7 am</p></div>
        <div><h2>Two offices</h2><p>{site.office1}</p><p>{site.office2}</p></div>
        <div><h2>Fasting tests</h2><p>Come early in the morning. Water is fine; no tea, coffee or food.</p></div>
      </div></section>
      <section className="tight"><div className="wrap"><Disclaimer /></div></section>
      <section className="cta"><div className="wrap"><h2>Stay at home. Book a home sample collection or nursing visit.</h2>
        <p className="actions"><Btn kind="light" href={wa('Hello NHC, I want to book a home sample collection.')}>Book Home Sample Collection</Btn><Btn kind="ghost" href={nursing}>Nursing Care Enquiry</Btn></p></div></section>
    </Layout>
  );
}
