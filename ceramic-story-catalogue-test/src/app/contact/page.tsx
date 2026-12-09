import { Suspense } from "react";
import { site } from "@/data/site";
import EnquiryForm from "@/components/Forms";
import { DirectionsLink } from "@/components/Site";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUpRight,
  Navigation,
  Clock3,
} from "lucide-react";

export const metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Ceramic Story | Visit Our Baner Showroom",
  description:
    "Visit Ceramic Story in Baner, Pune. Contact our showroom team by phone, WhatsApp or email, or send us your project enquiry.",
};

const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

export default function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-copy">
          <p className="eyebrow">WE'D LOVE TO HEAR FROM YOU</p>
          <h1>Every beautiful space begins with a conversation.</h1>
          <p className="contact-hero-description">
            Whether you are planning a new home, refreshing a room or
            working on a larger project, our team is here to help you
            find the right materials and inspiration.
          </p>
          <div className="contact-hero-actions">
            <a href="#contact-enquiry" className="button">
              Start an enquiry <ArrowUpRight size={15} />
            </a>
            <a href="#showroom-location" className="contact-text-link">
              Visit our showroom <span>↓</span>
            </a>
          </div>
        </div>
        <div className="contact-hero-side">
          <span className="contact-side-number">01 / 03</span>
          <div>
            <span className="contact-side-line" />
            <p>Thoughtfully curated materials.</p>
            <p>Considered spaces. Personal guidance.</p>
          </div>
        </div>
      </section>

      <section className="contact-main content-section">
        <div className="contact-heading">
          <div>
            <p className="eyebrow">LET'S CONNECT</p>
            <h2>A good place to<br />begin.</h2>
          </div>
          <p>
            Speak with our team, share your ideas, or visit us in Baner.
            We look forward to helping you bring your vision to life.
          </p>
        </div>

        <div className="contact-information">
          <article className="contact-info-card contact-info-featured">
            <div className="contact-info-icon"><Phone size={20} /></div>
            <p className="contact-info-label">CALL OUR TEAM</p>
            <h3>Let's talk details.</h3>
            {site.contacts.map((contact, index) => (
              <a className="contact-detail-link" href={`tel:${contact.phone}`} key={index}>
                <span>{contact.role}</span>
                <strong>{contact.display}</strong>
                <ArrowUpRight size={15} />
              </a>
            ))}
          </article>

          <article className="contact-info-card">
            <div className="contact-info-icon"><MessageCircle size={20} /></div>
            <p className="contact-info-label">WHATSAPP</p>
            <h3>A quick message works.</h3>
            <a className="contact-detail-link" href="https://wa.me/919175500000?text=Hello%20Ceramic%20Story" target="_blank" rel="noreferrer">
              <span>Manoj</span><strong>+91 9175500000</strong><ArrowUpRight size={15} />
            </a>
            <a className="contact-detail-link" href="https://wa.me/918888889330?text=Hello%20Ceramic%20Story" target="_blank" rel="noreferrer">
              <span>Sales</span><strong>+91 8888889330</strong><ArrowUpRight size={15} />
            </a>
          </article>

          <article className="contact-info-card">
            <div className="contact-info-icon"><Mail size={20} /></div>
            <p className="contact-info-label">WRITE TO US</p>
            <h3>Share your thoughts.</h3>
            <a className="contact-email-link" href={`mailto:${site.email}`}>
              {site.email}<ArrowUpRight size={15} />
            </a>
            <p className="contact-info-note">
              Send us your questions, product interests or project requirements.
            </p>
          </article>

          <article className="contact-info-card contact-address-card">
            <div className="contact-info-icon"><MapPin size={20} /></div>
            <p className="contact-info-label">FIND OUR SHOWROOM</p>
            <h3>Come see it in person.</h3>
            <p className="contact-address">{site.address}</p>
            <DirectionsLink href={directionsUrl}>
              Get directions <ArrowUpRight size={15} />
            </DirectionsLink>
          </article>
        </div>
      </section>

      <section className="contact-enquiry-section" id="contact-enquiry">
        <div className="contact-enquiry-intro">
          <p className="eyebrow">YOUR IDEAS, OUR ATTENTION</p>
          <h2>Tell us about the space you're imagining.</h2>
          <p>
            A few details will help our team understand what you are looking
            for and guide your next steps.
          </p>
          <div className="contact-enquiry-note">
            <span><Clock3 size={18} /></span>
            <p>Have a quick question? You can also reach us directly by phone or WhatsApp.</p>
          </div>
        </div>
        <div className="contact-form-panel">
          <p className="contact-form-kicker">PROJECT ENQUIRY <span>01 — 06</span></p>
          <h3>Let's get to know your project.</h3>
          <Suspense fallback={<p>Preparing your enquiry form...</p>}>
            <EnquiryForm />
          </Suspense>
        </div>
      </section>

      <section className="contact-map-section" id="showroom-location">
        <div className="contact-map-heading">
          <div>
            <p className="eyebrow">COME FIND US</p>
            <h2>Meet us in Baner.</h2>
          </div>
          <p>
            Explore our curated collections in person and let our team
            help you make thoughtful choices for your space.
          </p>
        </div>
        <div className="contact-map-layout">
          <div className="contact-map-frame">
            <iframe
              title="Ceramic Story showroom location in Baner, Pune"
              src={mapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <aside className="contact-map-card">
            <span className="contact-map-pin"><MapPin size={22} /></span>
            <p className="contact-info-label">CERAMIC STORY SHOWROOM</p>
            <h3>Baner, Pune</h3>
            <p>{site.address}</p>
            <a className="button" href={directionsUrl} target="_blank" rel="noreferrer">
              <Navigation size={15} /> Get directions <ArrowUpRight size={15} />
            </a>
          </aside>
        </div>
      </section>
    </main>
  );
}
