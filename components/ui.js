import Link from 'next/link';
import { Check } from 'lucide-react';
import { site, asset, preview, labs, photos, rupee, wa } from '../data/site';

// internal link: clean URLs in production, .html files in the preview build
export function A({ to, hash = '', children, ...rest }) {
  if (preview) return <a href={`${to || 'index'}.html${hash}`} {...rest}>{children}</a>;
  return <Link href={`/${to}${to ? '/' : ''}${hash}`} {...rest}>{children}</Link>;
}

export function Btn({ href, kind = 'book', icon: Icon, children }) {
  const external = href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {};
  return <a className={`btn btn-${kind}`} href={href} {...external}>{Icon && <Icon className="ic" aria-hidden="true" />}<span>{children}</span></a>;
}

export const Tel = ({ n }) => <a href={`tel:+91${n}`}>+91 {n}</a>;
export const Wa = ({ n }) => <a href={`https://wa.me/91${n}`} target="_blank" rel="noopener">+91 {n}</a>;

export const PageHead = ({ title, soft, children }) => (
  <section className={`page-head${soft ? ' soft' : ''}`}><div className="wrap"><h1>{title}</h1>{children}</div></section>
);

export const Checks = ({ items }) => (
  <ul className="checks">{items.map((t) => <li key={t}><Check className="ic" aria-hidden="true" /><span>{t}</span></li>)}</ul>
);

export const Tiles = ({ items, className = 'tiles' }) => (
  <ul className={className}>{items.map(([Icon, label]) => <li key={label}><Icon className="ic" aria-hidden="true" /><span>{label}</span></li>)}</ul>
);

export const Partners = () => (
  <ul className="partners">{labs.map((l) => <li key={l.name}>{l.name}{!l.ready && <small>Price list coming soon</small>}</li>)}</ul>
);

// real photo when set in data/site.js, otherwise a coloured panel
export function Photo({ name, alt, items }) {
  if (photos[name]) return <img className="photo" src={asset(photos[name])} alt={alt} />;
  return (
    <ul className="panel">{items.map(([Icon, title, text], i) => (
      <li key={title} className={`c${i}`}><Icon className="ic" aria-hidden="true" /><b>{title}</b><span>{text}</span></li>
    ))}</ul>
  );
}

export const Price = ({ item }) => <span className="pr"><s>{rupee(item.price)}</s><strong>{rupee(item.special)}</strong></span>;

export const Deals = ({ items }) => (
  <div className="deal-grid">{items.map(([title, item]) => (
    <article className="deal" key={title}>
      <span className="off">20% off</span><h3>{title}</h3><Price item={item} />
      <Btn kind="outline" href={wa(`Hello NHC, I want to book: ${item.name} (special price ${rupee(item.special)}).`)}>Book</Btn>
    </article>
  ))}</div>
);

export const Disclaimer = () => <p className="disclaimer"><b>Medical disclaimer.</b> {site.disclaimer}</p>;
