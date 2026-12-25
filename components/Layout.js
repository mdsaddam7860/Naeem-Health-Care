import Head from "next/head";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, Phone, Mail } from "lucide-react";
import { A, Btn, Tel, Wa } from "./ui";
import { site, asset, bookUrl } from "../data/site";

const pages = [
  ["", "Home"],
  ["tests", "Tests & Prices"],
  ["packages", "Health Packages"],
  ["nursing", "Nursing & Home Care"],
  ["reports", "Reports"],
  ["contact", "Contact"],
];

export default function Layout({ page, title, description, children }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <link rel="icon" href={asset("assets/emblem.png")} />
        <link rel="stylesheet" href={asset("css/style.css")} />
      </Head>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="topbar">
        <div className="wrap">
          <p>
            Mon–Sat: 7 am – 8 pm · Sunday: 7 am – 12 noon{" "}
            <span className="hide-s">
              · Home Collection &amp; Nursing from 7 am
            </span>
          </p>
          <p className="top-contact">
            <span>
              Call: <Tel n={site.phone} />
            </span>
            <span>
              WhatsApp: <Wa n={site.frontDesk} />
            </span>
          </p>
        </div>
      </div>
      <header className="nav">
        <div className="wrap">
          <A to="" className="brand">
            <img
              src={asset("assets/emblem.png")}
              alt="N.H.C emblem"
              width="60"
              height="62"
            />
            <span>
              <b>Naeem Health Care</b>
              <small>Diagnostic Centre · N.H.C</small>
            </span>
          </A>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            <Menu className="ic" aria-hidden="true" />
            <span>Menu</span>
          </button>
          <nav
            id="menu"
            aria-label="Main"
            className={open ? "open" : undefined}
          >
            <ul>
              {pages.map(([to, label]) => (
                <li key={label}>
                  <A to={to} aria-current={to === page ? "page" : undefined}>
                    {label}
                  </A>
                </li>
              ))}
            </ul>
            <Btn href={bookUrl}>Book Home Collection</Btn>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="wrap">
          <div>
            <div className="f-brand">
              <img
                src={asset("assets/emblem.png")}
                alt=""
                width="64"
                height="66"
              />
              <strong>
                Naeem Health Care
                <br />
                Diagnostic Centre
              </strong>
            </div>
            <p>
              Pathology lab, home sample collection, home healthcare and
              nursing, and hospital coordination in Phulwari Sharif, Patna.
            </p>
            <p lang="hi" className="hi">
              सही जांच, बेहतर इलाज, स्वस्थ परिवार
            </p>
            <p className="social">
              <a
                href={bookUrl}
                target="_blank"
                rel="noopener"
                aria-label="WhatsApp"
              >
                <MessageCircle className="ic" />
              </a>
              <a href={`tel:+91${site.phone}`} aria-label="Call">
                <Phone className="ic" />
              </a>
              <a href={`mailto:${site.email}`} aria-label="Email">
                <Mail className="ic" />
              </a>
            </p>
          </div>
          <div>
            <h2>Hours</h2>
            <p>
              Mon–Sat: 7 am – 8 pm
              <br />
              Sunday: 7 am – 12 noon
              <br />
              Home collection and nursing from 7 am
            </p>
            <p>
              Front desk: <Tel n={site.frontDesk} />
              <br />
              Phone: <Tel n={site.phone} />
              <br />
              WhatsApp: <Wa n={site.whatsappAlt} />
            </p>
          </div>
          <div>
            <h2>Our office</h2>

            <p>{site.office2}</p>
          </div>
          <div>
            <h2>Explore</h2>
            <ul>
              {pages.map(([to, label]) => (
                <li key={label}>
                  <A to={to}>{label}</A>
                </li>
              ))}
            </ul>
          </div>
          <div className="f-end">
            <p>{site.disclaimer}</p>
            <p>
              Lab Incharge: Md. Shadab Akhtar ·{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
        </div>
      </footer>
      <div className="dock">
        <Btn kind="navy" icon={Phone} href={`tel:+91${site.phone}`}>
          Call
        </Btn>
        <Btn kind="wa" icon={MessageCircle} href={bookUrl}>
          Book on WhatsApp
        </Btn>
      </div>
    </>
  );
}
