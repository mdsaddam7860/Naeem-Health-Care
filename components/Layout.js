import Head from "next/head";
import { useEffect, useState } from "react";
// components/Layout.js
import { MessageCircle, Phone, Mail, Menu } from "lucide-react";
import { A, Btn, Tel, Wa } from "./ui";
import { site, asset, bookUrl } from "../data/site";

const InstagramIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const pages = [
  ["", "Home"],
  ["tests", "Tests & Prices"],
  ["packages", "Health Packages"],
  ["nursing", "Nursing & Home Care"],
  ["reports", "Reports"],
  ["contact", "Contact"],
];

// 1. Define schema outside the component
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["MedicalBusiness", "MedicalClinic"],
  "@id": "https://www.naeemhealthcarediagnosticcentre.com/#organization",
  name: "Naeem Health Care Diagnostic Centre",
  alternateName: "N.H.C",
  url: "https://www.naeemhealthcarediagnosticcentre.com/",
  telephone: "+91-6204003105",
  image: "https://www.naeemhealthcarediagnosticcentre.com/assets/emblem.png",
  description:
    "Naeem Health Care Diagnostic Centre (N.H.C) is an authorised diagnostic centre with an in-house pathology lab in Phulwari Sharif, Patna. We offer blood tests, ECG, health checkup packages, home sample collection, and trained male/female nursing care at home within 10 km.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Chouraha Road, Kasab Tola More",
    addressLocality: "Phulwari Sharif",
    addressRegion: "Bihar",
    postalCode: "801505",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 25.5941,
      longitude: 85.1376,
    },
    geoRadius: "10000",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "07:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "07:00",
      closes: "12:00",
    },
  ],
  medicalSpecialty: "Pathology",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Diagnostic & Home Healthcare Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Blood Tests & Pathology Lab",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Home Sample Collection",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Home Nursing Care",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "ECG & Health Checkup Packages",
        },
      },
    ],
  },
};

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
        {/* <link rel="stylesheet" href={asset("css/style.css")} /> */}

        {/* Local Business SEO Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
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
                rel="noopener noreferrer"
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
              <a
                href={
                  site.instagram || "https://www.instagram.com/your_username"
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon className="ic" />
              </a>
              <a
                href={site.facebook || "https://www.facebook.com/your_page"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FacebookIcon className="ic" />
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
