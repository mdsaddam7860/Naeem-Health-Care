import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { site } from '../data/site';

// Opens WhatsApp with the details filled in. Nothing is stored or sent by the website.
export default function WaForm({ kind, services, buttons, email }) {
  const [error, setError] = useState('');
  const [url, setUrl] = useState('');
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (!data.get('Name').trim() || data.get('Phone').replace(/\D/g, '').length < 10) {
      setUrl('');
      return setError('Enter your name and a phone number with at least 10 digits.');
    }
    setError('');
    const lines = [`${kind} - N.H.C`];
    for (const [key, value] of data) if (value.trim()) lines.push(`${key}: ${value.trim()}`);
    const number = e.nativeEvent.submitter?.value || site.frontDesk;
    const link = `https://wa.me/91${number}?text=${encodeURIComponent(lines.join('\n'))}`;
    setUrl(link);
    window.open(link, '_blank', 'noopener');
  }
  return (
    <form className="card wa-form" onSubmit={submit} noValidate>
      <label htmlFor="f-name">Name</label><input id="f-name" name="Name" autoComplete="name" />
      <label htmlFor="f-phone">Phone</label><input id="f-phone" name="Phone" type="tel" autoComplete="tel" />
      {email && <><label htmlFor="f-email">Email (optional)</label><input id="f-email" name="Email" type="email" autoComplete="email" /></>}
      <label htmlFor="f-service">Service needed</label>
      <select id="f-service" name="Service">{services.map((s) => <option key={s}>{s}</option>)}</select>
      <label htmlFor="f-msg">Message</label><textarea id="f-msg" name="Message" rows="4" />
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">{buttons.map(([number, label, style]) => (
        <button key={number} type="submit" value={number} className={`btn btn-${style}`}><MessageCircle className="ic" aria-hidden="true" /><span>{label}</span></button>
      ))}</div>
      {url && <p className="sent" role="status">Your message is ready. <a href={url} target="_blank" rel="noopener">Open WhatsApp</a> and press send.</p>}
      <p className="small">This opens WhatsApp with your details filled in. Nothing is sent until you press send there.</p>
    </form>
  );
}
