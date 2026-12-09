import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { site } from "@/data/site";
import { CTA, DirectionsLink } from "@/components/Site";

export const metadata = {
  alternates: { canonical: "/showroom" },
  title: "Visit Our Showroom in Baner, Pune",
  description:
    "Visit Ceramic Story at Pavilion Apartment, Radha Chowk, Baner, Pune and explore our showroom collections.",
};

const showroomImages = [
  { file: "Hero Storefront.png", title: "Ceramic Story Showroom" },
  { file: "Showroom-Exterior.png", title: "Showroom Exterior" },
  { file: "Exterior Showroom.png", title: "Our Showroom" },
  { file: "BRIZO & DELTA Display.png", title: "Brizo and Delta Display" },
  { file: "DURAVIT Basin Collection.png", title: "Duravit Basin Collection" },
  { file: "DURAVIT Happy D.2 Plus.png", title: "Duravit Happy D.2 Plus" },
  { file: "DURAVIT Vanity Display.png", title: "Duravit Vanity Display" },
  { file: "Digital Door Locks & Hardware.png", title: "Digital Door Locks and Hardware" },
  { file: "Glass & Hardware Display.png", title: "Glass and Hardware Display" },
  { file: "Shower & Bath Collection.png", title: "Shower and Bath Collection" },
];

export default function Showroom() {
  return (
    <>
      <section className="page-intro showroom-page-intro">
        <div className="page-intro-copy">
          <p className="eyebrow">THE SHOWROOM</p>
          <h1>Come experience the details.</h1>
          <p>
            Explore materials, compare possibilities and speak with our team
            at our Baner, Pune showroom.
          </p>
        </div>

        <div className="page-intro-image">
          <Image
            src="/images/showroom/Exterior Showroom.png"
            alt="Ceramic Story showroom storefront"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 55vw"
          />
        </div>
      </section>

      <section className="content-section">
        <div className="contact-grid">
          <div>
            <p className="eyebrow">PLAN YOUR VISIT</p>
            <h2 style={{ fontSize: "3.8rem" }}>
              We look forward to welcoming you.
            </h2>
            <p className="muted">
              For current showroom timings and assistance planning your visit,
              please contact the team before travelling.
            </p>

            <div className="contact-card">
              <MapPin size={18} />
              <p>{site.address}</p>
              <DirectionsLink
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
              >
                <span className="text-link">Get directions ↗</span>
              </DirectionsLink>
            </div>

            <div className="contact-card">
              <Phone size={18} />
              {site.contacts.map((c, i) => (
                <a href={`tel:${c.phone}`} key={i}>
                  {c.role}: {c.display}
                </a>
              ))}
            </div>

            <div className="contact-card">
              <Mail size={18} />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>

            <CTA href="/contact">Contact the showroom</CTA>
          </div>

          <div>
            <p className="eyebrow">A CLOSER LOOK</p>
            <h2 style={{ fontSize: "3rem", marginBottom: 25 }}>
              Explore our showroom.
            </h2>
            <p className="muted">
              Discover our displays, collections, materials and design details
              through photographs of our actual showroom.
            </p>
          </div>
        </div>

        <div
          className="gallery-grid showroom-gallery"
          style={{ marginTop: 55 }}
        >
          {showroomImages.map((item) => (
            <div className="image-tile showroom-gallery-card" key={item.file}>
              <Image
                src={`/images/showroom/${encodeURIComponent(item.file)}`}
                alt={item.title}
                className="showroom-gallery-image"
                fill
                sizes="(max-width: 650px) 50vw, 50vw"
              />
              <span className="showroom-gallery-caption">{item.title}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 45 }}>
          <CTA href="/contact">Plan your showroom visit</CTA>
        </div>
      </section>
    </>
  );
}
