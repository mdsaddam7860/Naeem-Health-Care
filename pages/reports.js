import { Send, Printer, Lock } from 'lucide-react';
import Layout from '../components/Layout';
import { Checks, PageHead, Partners, Disclaimer } from '../components/ui';

const delivery = [[Send, 'By Email or WhatsApp', 'Your report arrives as a PDF.'], [Printer, 'Printed Copy at Centre', 'Collect a printout from the centre.'], [Lock, 'Kept Private', 'Your reports are kept private.']];
const times = [['Routine blood', 'Same day by 8 pm'], ['Thyroid, vitamins, HbA1c', 'Next day'], ['Urine culture', '48–72 hours'], ['Referral / partner lab tests', 'Told at booking']];

export default function Reports() {
  return (
    <Layout page="reports" title="Reports and Test Preparation | N.H.C Patna" description="How and when you get reports, and how to prepare for blood and urine tests.">
      <PageHead title="Reports & test preparation"><p>When your report will be ready, and how to prepare.</p></PageHead>
      <section className="tight"><div className="wrap grid g3">{delivery.map(([Icon, title, text]) => (
        <div className="card" key={title}><Icon className="ic big" aria-hidden="true" /><h2 className="h-card">{title}</h2><p>{text}</p></div>
      ))}</div></section>
      <section className="tight"><div className="wrap narrow"><h2>Report times</h2>
        <table><thead><tr><th scope="col">Test</th><th scope="col">Report ready</th></tr></thead>
          <tbody>{times.map(([test, time]) => <tr key={test}><td>{test}</td><td>{time}</td></tr>)}</tbody></table></div></section>
      <section className="organic"><div className="wrap narrow"><h2>Before your test</h2><Checks items={['Fast for 8–12 hours if your test needs it (lipid profile: 10–12 hours). Plain water is fine.', 'Continue your usual medicines unless your doctor advises otherwise.', 'For urine tests, bring a clean morning sample.', 'Tell us if you are pregnant or take blood thinners.']} /></div></section>
      <section><div className="wrap narrow"><h2>Quality &amp; supervision</h2><p>Supervised by Md. Shadab Akhtar (Lab Incharge) and qualified pathologists. Authorised collection network:</p><Partners /><Disclaimer /></div></section>
    </Layout>
  );
}
