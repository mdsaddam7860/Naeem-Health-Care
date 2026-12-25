import Layout from '../components/Layout';
import { A, Btn, Checks, PageHead } from '../components/ui';
import { wa } from '../data/site';

const main = [
  { name: 'Basic Health Check', price: '999', meta: 'Fasting 10–12 hrs', items: ['CBC', 'Blood sugar fasting', 'Lipid profile', 'LFT & KFT', 'Urine routine'] },
  { name: 'Full Body Check', price: '2,499', meta: 'Fasting 10–12 hrs', featured: true, items: ['Everything in Basic', 'HbA1c', 'Thyroid T3, T4, TSH', 'Vitamin D & B12', 'Iron studies'] },
  { name: 'Senior Citizen Check', price: '1,999', meta: 'Ages 60+ · Fasting 10–12 hrs', items: ['Everything in Basic', 'HbA1c', 'TSH', 'Calcium & uric acid', 'Free home collection'] },
];
const others = [["Women's health check", '1,799'], ['Diabetes check', '1,199'], ['Thyroid & vitamin check', '2,199'], ['Pre-employment basic', '799']];

export default function Packages() {
  return (
    <Layout page="packages" title="Health Check Packages | N.H.C Patna" description="Health check packages from Naeem Health Care Diagnostic Centre. Book on WhatsApp.">
      <PageHead title="Health check packages"><p>One sample collection, one PDF with all your reports.</p></PageHead>
      <section className="tight"><div className="wrap grid g3 pkgs">{main.map((p) => (
        <article key={p.name} className={`card pkg${p.featured ? ' feat' : ''}`}>
          {p.featured && <p className="badge">MOST BOOKED</p>}
          <h2>{p.name}</h2><p className="price">₹{p.price} <small>indicative</small></p><p className="muted">{p.meta}</p>
          <Checks items={p.items} />
          <Btn kind={p.featured ? 'book' : 'outline'} href={wa(`Hello NHC, I want to book the ${p.name} (₹${p.price}).`)}>Book {p.name}</Btn>
        </article>
      ))}</div></section>
      <section className="tight"><div className="wrap narrow"><h2>Other packages</h2>
        <ul className="rows">{others.map(([name, price]) => (
          <li key={name}><div><b>{name}</b><a href={wa(`Hello NHC, please tell me about the ${name} package.`)} target="_blank" rel="noopener">Ask what is included</a></div><strong>₹{price}</strong></li>
        ))}</ul>
        <p className="actions"><A to="tests" hash="#packages" className="btn btn-navy">See the Thyrocare and Naeem Health Care list</A></p>
        <p className="note">Price lists for Medanta Labs, Dr Lal PathLabs and Tata 1mg are coming soon.</p>
        <div className="tint"><h2>About packages</h2><Checks items={['One sample collection for the whole package', 'All reports in one PDF', 'Free home collection above ₹999', 'A package is not a diagnosis; discuss results with your doctor']} /></div>
      </div></section>
    </Layout>
  );
}
