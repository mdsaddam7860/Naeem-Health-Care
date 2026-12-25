import { useEffect, useState } from "react";
import { MapPin, Phone, MessageCircle, Mail, Clock } from "lucide-react";
import Layout from "../components/Layout";
import WaForm from "../components/WaForm";
import { Btn, PageHead, Tel, Wa } from "../components/ui";
import { site, preview } from "../data/site";

export default function Contact() {
  const [map, setMap] = useState(false);
  useEffect(() => setMap(!preview), []); // the preview cannot load outside frames
  const cards = [
    [MapPin, "First office", site.office1],
    [MapPin, "Second office", site.office2],
    [
      Phone,
      "Phone",
      <>
        <Tel n={site.phone} />
        <br />
        Front desk: <Tel n={site.frontDesk} />
      </>,
    ],
    [
      MessageCircle,
      "WhatsApp",
      <>
        <Wa n={site.whatsappAlt} />
        <br />
        <Wa n={site.whatsappAlt} />
      </>,
    ],
    [Mail, "Email", <a href={`mailto:${site.email}`}>{site.email}</a>],
    [
      Clock,
      "Hours",
      <>
        Mon–Sat: 7 am – 8 pm
        <br />
        Sunday: 7 am – 12 noon
      </>,
    ],
  ];
  return (
    <Layout
      page="contact"
      title="Contact | N.H.C Patna"
      description="Addresses, phone and WhatsApp numbers, email, hours and map for N.H.C, Phulwari Sharif, Patna."
    >
      <PageHead title="Contact us">
        <p>Call, WhatsApp or visit either office in Phulwari Sharif.</p>
      </PageHead>
      <section className="tight">
        <div className="wrap grid g3">
          {cards.map(([Icon, title, body]) => (
            <div className="card contact" key={title}>
              <Icon className="ic big" aria-hidden="true" />
              <h2 className="h-card">{title}</h2>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="organic">
        <div className="wrap split top">
          <div>
            <h2>Find us</h2>
            <div className="map">
              {map ? (
                <iframe
                  src={site.mapEmbed}
                  title="Map showing Naeem Health Care Diagnostic Centre"
                  loading="lazy"
                />
              ) : (
                <div>
                  <MapPin className="ic big" />
                  <p>
                    Naeem Health Care Diagnostic Centre
                    <br />
                    Phulwari Sharif, Patna
                  </p>
                </div>
              )}
            </div>
            <p className="actions">
              <Btn kind="navy" icon={MapPin} href={site.mapsUrl}>
                Open in Google Maps
              </Btn>
            </p>
          </div>
          <div>
            <h2>Send a message</h2>
            <WaForm
              kind="Website enquiry"
              email
              services={[
                "Lab Test",
                "Home Collection",
                "Nursing Care",
                "Equipment",
              ]}
              buttons={[[site.frontDesk, "Send via WhatsApp", "wa"]]}
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}
