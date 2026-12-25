import { useEffect, useState } from 'react';
import { MessageCircle, Camera, Send, IndianRupee, ClipboardCheck } from 'lucide-react';
import Layout from '../components/Layout';
import { Btn, PageHead, Photo, Price } from '../components/ui';
import { bookUrl, wa, rupee } from '../data/site';
import rates from '../data/rates.json';

const needs = [['', 'All'], ['fever', 'Fever'], ['diabetes', 'Diabetes'], ['thyroid', 'Thyroid'], ['vitamins', 'Vitamins'], ['heart', 'Heart'], ['liver', 'Liver'], ['kidney', 'Kidney'], ['fullbody', 'Full body'], ['women', 'Women'], ['men', 'Men'], ['allergy', 'Allergy']];
const lists = ['Naeem Health Care & Thyrocare', 'Medanta Labs', 'Dr Lal PathLabs', 'Tata 1mg'];
const steps = [[Camera, 'Photograph', 'Your prescription'], [Send, 'Send it', 'On WhatsApp'], [IndianRupee, 'Get the price', 'For each test'], [ClipboardCheck, 'Prepare', 'Fasting and timing']];
const isPackage = (r) => r.sheet === 'PACKAGES';

export default function Tests() {
  const [lab, setLab] = useState(lists[0]);
  const [kind, setKind] = useState('p');
  const [cat, setCat] = useState('');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(30);

  // links such as /tests/#fever or /tests/#general
  useEffect(() => {
    function fromHash() {
      const h = window.location.hash.slice(1);
      if (h === 'general') setKind('g');
      if (h === 'packages') setKind('p');
      if (h && needs.some(([k]) => k === h)) {
        setCat(h);
        setKind(rates.some((r) => !isPackage(r) && r.cats.includes(h)) ? 'g' : 'p');
      }
      setLab(lists[0]);
      setLimit(30);
    }
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const match = rates.filter((r) => (!cat || r.cats.includes(cat)) && words.every((w) => `${r.name} ${r.code}`.toLowerCase().includes(w)));
  const packages = match.filter(isPackage);
  const general = match.filter((r) => !isPackage(r));
  const rows = kind === 'p' ? packages : general;
  const change = (set) => (value) => { set(value); setLimit(30); };

  return (
    <Layout page="tests" title="Tests and Prices | N.H.C Patna" description="Test and package prices at Naeem Health Care Diagnostic Centre. Search, filter by health need and book on WhatsApp.">
      <PageHead title="Tests and prices"><p>Search by test name, or pick a health need. Can&apos;t find yours? Call or WhatsApp us with your prescription.</p></PageHead>
      <section className="tight"><div className="wrap narrow">
        <div className="labs" role="group" aria-label="Choose a lab price list">{lists.map((name, i) => (
          <button key={name} type="button" aria-pressed={lab === name} onClick={() => setLab(name)}>{name}<small>{i ? 'Coming soon' : 'Price list'}</small></button>
        ))}</div>
        {lab !== lists[0] ? (
          <div className="card soon">
            <h2>{lab} price list coming soon</h2>
            <p>WhatsApp us the test name and we will tell you the price.</p>
            <Btn kind="wa" icon={MessageCircle} href={wa(`Hello NHC, what is the ${lab} price for this test: `)}>Ask on WhatsApp</Btn>
          </div>
        ) : (
          <>
            <div className="tabs" role="group" aria-label="Choose list">
              <button type="button" aria-pressed={kind === 'p'} onClick={() => change(setKind)('p')}>Packages <span>{packages.length.toLocaleString('en-IN')}</span></button>
              <button type="button" aria-pressed={kind === 'g'} onClick={() => change(setKind)('g')}>General tests <span>{general.length.toLocaleString('en-IN')}</span></button>
            </div>
            <label htmlFor="q">Search tests and packages</label>
            <input id="q" type="search" placeholder="e.g. lipid, dengue, vitamin D" autoComplete="off" value={query} onChange={(e) => change(setQuery)(e.target.value)} />
            <div className="chips" role="group" aria-label="Health need">{needs.map(([key, label]) => (
              <button key={label} type="button" className="pill" aria-pressed={cat === key} onClick={() => change(setCat)(key)}>{label}</button>
            ))}</div>
            <p className="note" role="status">{rows.length
              ? `Showing ${Math.min(limit, rows.length)} of ${rows.length}. Special price is 20% off.`
              : 'No match here. Try the other tab, tap All, or WhatsApp us your prescription.'}</p>
            {rows.length > 0 && <ul className="rows">{rows.slice(0, limit).map((r) => (
              <li key={`${r.sheet}-${r.code}`}>
                <div><b>{r.name}</b></div>
                <Price item={r} />
                <a className="mini" target="_blank" rel="noopener" aria-label={`Book ${r.name}`} href={wa(`Hello NHC, I want to book: ${r.name} [${r.code}] (special price ${rupee(r.special)}).`)}>Book</a>
              </li>
            ))}</ul>}
            {rows.length > limit && <p className="actions"><button type="button" className="btn btn-navy" onClick={() => setLimit(limit + 50)}>Show more</button></p>}
            <p className="note">This price list is for Naeem Health Care and Thyrocare only. Please confirm the price, preparation and report time when booking.</p>
            <p className="actions"><Btn href={bookUrl}>Book a test</Btn></p>
          </>
        )}
      </div></section>
      <section className="organic"><div className="wrap split"><Photo name="lab" alt="The N.H.C laboratory" items={steps} />
        <div><h2>Not sure which test?</h2><p>Send a photo of your doctor&apos;s prescription on WhatsApp and we will tell you the tests, price and preparation.</p>
          <p className="actions"><Btn kind="wa" icon={MessageCircle} href={wa('Hello NHC, I am sending my prescription. Please tell me the tests, price and preparation.')}>Send on WhatsApp</Btn></p>
          <p className="small">Attach the photo in the chat after it opens.</p></div></div></section>
    </Layout>
  );
}
