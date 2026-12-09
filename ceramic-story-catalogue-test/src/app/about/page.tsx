import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CTA } from "@/components/Site";

export const metadata = {
  alternates: { canonical: "/about" },
  title: "Our Story | Ceramic Story Pune",
  description: "Discover Ceramic Story, a premium destination for tiles, bathware and thoughtfully curated home solutions in Baner, Pune.",
};

export default function About() {
  return (
    <main className="about-editorial">
      <section className="about-hero about-hero-full">
        <Image
          className="about-hero-background"
          src="/images/showroom/Hero Storefront.png"
          alt="Ceramic Story premium showroom in Baner, Pune"
          fill
          priority
          sizes="100vw"
        />
        <div className="about-hero-overlay" />
        <div className="about-hero-copy about-hero-copy-full">
          <p className="eyebrow">OUR STORY · CERAMIC STORY, PUNE</p>
          <h1>A place where materials become <em>meaningful spaces.</em></h1>
          <p>
            More than a showroom, Ceramic Story is a place to explore ideas,
            discover exceptional materials and bring the details of a
            thoughtfully designed home together.
          </p>
          <Link href="/showroom" className="about-discover-link">
            Discover our showroom <ArrowUpRight size={17} />
          </Link>
        </div>
        <span className="about-image-caption">
          CURATED MATERIALS. CONSIDERED SPACES. · BANER, PUNE
        </span>
        <a className="about-scroll-cue" href="#our-story">
          <span>SCROLL TO DISCOVER</span>
          <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section className="about-introduction" id="our-story">
        <p className="eyebrow">THE THINKING BEHIND THE SPACE</p>
        <h2>Every detail has a place. Every choice tells a story.</h2>
        <div className="about-intro-copy">
          <p>
            The character of a space is shaped by the details: the surface
            underfoot, the texture on a wall, the curve of a basin and the
            finish of a fitting. When these elements work together, a house
            begins to feel like a home.
          </p>
          <p>
            Ceramic Story brings together a considered selection of tiles,
            sanitaryware, bathware, faucets, showers, kitchen solutions,
            plumbing and lifestyle products, all under one roof.
          </p>
        </div>
      </section>

      <section className="about-showcase">
        <div className="about-showcase-image">
          <Image
            src="/images/showroom/DURAVIT Vanity Display.png"
            alt="Curated premium bathroom vanity display at Ceramic Story"
            fill
            sizes="(max-width: 800px) 100vw, 52vw"
          />
        </div>
        <div className="about-showcase-copy">
          <p className="eyebrow">EXPLORE · COMPARE · ENVISION</p>
          <h2>See the details. Feel the difference.</h2>
          <p>
            Explore finishes, compare textures and discover how different
            materials and products come together. Our showroom brings
            inspiration closer to the decisions that shape your project.
          </p>
          <p>
            Whether you are planning a new home, refreshing a bathroom or
            working on a design project, our team welcomes you to explore
            possibilities at your own pace.
          </p>
          <CTA href="/contact">Plan your visit</CTA>
        </div>
      </section>

      <section className="about-values">
        <div className="about-values-heading">
          <p className="eyebrow">WHAT YOU CAN EXPECT</p>
          <h2>A more considered way to choose.</h2>
        </div>
        <div className="about-value-grid">
          <article>
            <span>01</span>
            <h3>Curated collections</h3>
            <p>Explore a thoughtful mix of established brands and products across essential home categories.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Connected choices</h3>
            <p>Bring surfaces, fittings and complementary details together as you shape your space.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Personal guidance</h3>
            <p>Discuss your requirements with our team and make informed choices for your project.</p>
          </article>
        </div>
      </section>

      <section className="about-closing">
        <p className="eyebrow">YOUR SPACE. YOUR STORY.</p>
        <h2>Let’s find the details that make it yours.</h2>
        <CTA href="/showroom">Explore the showroom</CTA>
      </section>
    </main>
  );
}
