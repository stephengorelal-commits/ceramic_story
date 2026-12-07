import Image from "next/image";import Link from "next/link";import {ArrowUpRight,ArrowRight,MapPin} from "lucide-react";import {categories,articles} from "@/data/catalog";import {site} from "@/data/site";import {CTA,SectionHeading} from "@/components/Site";import {trackEvent} from "@/lib/analytics";
import BrandLogoGallery from "@/components/BrandLogoGallery";
const img=(id:string,w=1000)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
const categoryImages: Record<string, string> = {
  "premium-tiles": "/images/discover/Premium Tiles.jpg",
  "sanitaryware": "/images/discover/Sanitaryware.jpg",
  "wash-basins": "/images/discover/Wash Basins.jpg",
  "faucets-and-mixers": "/images/discover/Faucets and Mixers.jpg",
  "showers": "/images/discover/Showers.jpg",
  "bathtubs": "/images/discover/Bathtubs.jpg",
  "bathroom-furniture": "/images/discover/Bathroom Furniture.jpg",
  "bathroom-accessories": "/images/discover/Bathroom Accessories.jpg",
  "kitchen-sinks": "/images/discover/Kitchen Sinks.jpg",
  "kitchen-faucets": "/images/discover/Kitchen Faucets.jpg",
  "digital-door-locks": "/images/discover/Digital Door Locks.jpg",
  "plumbing-solutions": "/images/discover/Plumbing Solutions.jpg",
  "home-lifestyle-solutions": "/images/discover/Home Lifestyle Solutions.jpg",
};
export default function Home(){return <><section className="hero hero-split">
  <div className="hero-panel">
    <div className="hero-panel-content">
      <p className="eyebrow">PREMIUM BATHROOM &amp; LIFESTYLE SOLUTIONS</p>

      <h1>
        Where <span className="hero-highlight">Every Space</span>
        <br />
        Finds Its <span className="hero-highlight">Story.</span>
      </h1>

      <span className="hero-gold-line" />

      <p className="hero-copy">
        Tiles, Bathware, Sanitaryware, Faucets, Showers,
        Kitchen Solutions and Home Lifestyle Products.
      </p>

      <div className="hero-actions">
        <CTA href="/products">Explore Products</CTA>
        <CTA href="/brands" light>Explore Brands</CTA>
      </div>
    </div>
  </div>

  <div className="hero-image-panel">
    <Image
      src="/images/hero/ceramic-story-hero.webp"
      alt="Luxury contemporary bathroom with premium finishes and fittings"
      fill
      priority
      sizes="(max-width: 700px) 100vw, 58vw"
    />
    <div className="hero-image-caption">
      CERAMIC STORY · BANER, PUNE
    </div>
    <div className="hero-image-indicators">
      <span className="active" />
      <span />
      <span />
    </div>
  </div>
</section>
<section className="intro-section"><div className="intro-grid"><div className="intro-image">
  <Image
    src="/images/showroom/duravit-showroom.webp"
    alt="Duravit premium bathroom showroom display"
    fill
    sizes="(max-width:650px) 100vw,50vw"
    className="intro-image-backdrop"
    aria-hidden="true"
  />
  <Image
    src="/images/showroom/duravit-showroom.webp"
    alt="Duravit premium bathroom showroom with vanity, bathware and fittings"
    fill
    priority
    sizes="(max-width:650px) 100vw,50vw"
    className="intro-image-main"
  />
</div><div className="intro-copy">
  <p className="eyebrow">THE CERAMIC STORY APPROACH</p>
  <h2>
    Thoughtfully <span className="intro-highlight">chosen.</span>
    <br />
    Beautifully <span className="intro-highlight">lived.</span>
  </h2>
  <p className="intro-lead">
    The details make a space feel extraordinary. Discover a considered
    collection of surfaces, bathware and home solutions that bring your
    vision to life.
  </p>
  <p className="intro-description">
    At Ceramic Story, we bring together distinctive designs and trusted
    international and Indian brands, with a personal showroom experience
    to help you make confident choices for every space.
  </p>
  <div className="intro-categories">
    <span>Tiles</span>
    <span>Bathware</span>
    <span>Kitchen</span>
    <span>Home</span>
  </div>
  <Link className="text-link" href="/about">
    Discover our story <ArrowUpRight size={15}/>
  </Link>
</div></div></section>
<section className="section categories-section"><SectionHeading eyebrow="EXPLORE OUR WORLD" title="Considered choices for every space." description="From expressive surfaces to the details of daily rituals, explore the categories that bring a home together."/><div className="category-grid">{categories.map((c,i)=><Link href={`/products/${c.slug}`} className="category-card" key={c.slug}><Image src={categoryImages[c.slug] || img(c.image,800)} alt={`${c.name} interior inspiration`} fill sizes="(max-width:650px) 50vw,33vw"/><div className="card-content"><h3>{c.name}</h3><span>Explore category <ArrowUpRight size={13}/></span></div></Link>)}</div></section>
<BrandLogoGallery />
<section className="feature-split"><div className="feature-image"><Image src={img("photo-1600607687920-4e2a09cf159d")} alt="Refined bathroom interior inspiration" fill sizes="(max-width:650px) 100vw,55vw"/></div><div className="feature-copy"><p className="eyebrow">FEATURED BRAND · DURAVIT</p><h2>Designed around the art of bathing.</h2><p>Discover Duravit within the Ceramic Story bathroom portfolio. Explore bathroom inspiration and enquire with our team about current collections and availability.</p><Link className="text-link" href="/brands/duravit">Explore Duravit <ArrowUpRight size={15}/></Link></div></section>
<section className="section"><SectionHeading eyebrow="THE ART OF BATHING" title="A more considered daily ritual." description="Bring together basins, faucets, showers, bathtubs and bathroom furniture to create a cohesive bathing space."/><div className="editorial-row">{categories.slice(1,4).map(c=><Link className="editorial-card" href={`/products/${c.slug}`} key={c.slug}><div className="image-tile"><Image src={img(c.image)} alt={c.name} fill sizes="33vw"/></div><h3>{c.name}</h3><p>{c.intro}</p><span className="text-link">Explore <ArrowRight size={14}/></span></Link>)}</div></section>
<section className="feature-split"><div className="feature-copy"><p className="eyebrow">SURFACES & MATERIALS</p><h2>Texture. Tone. Timeless character.</h2><p>Marble-inspired patterns, porcelain, ceramic and stone finishes can transform the feeling of an interior. Explore surfaces and discover combinations that work with your light, layout and lifestyle.</p><Link href="/products/premium-tiles" className="text-link">Explore premium tiles <ArrowUpRight size={15}/></Link></div><div className="feature-image"><Image src={img("photo-1600210492486-724fe5c67fb0")} alt="Natural stone and architectural interior materials" fill sizes="(max-width:650px) 100vw,55vw"/></div></section>
<section className="section"><SectionHeading eyebrow="KITCHEN & HOME" title="Thoughtful details beyond the bathroom." description="Explore kitchen and home solutions from names including Franke, Carysil, Nirali, Hafele, Yale and Panasonic."/><div className="editorial-row">{categories.slice(8,11).map(c=><Link className="editorial-card" href={`/products/${c.slug}`} key={c.slug}><div className="image-tile"><Image src={img(c.image)} alt={c.name} fill sizes="33vw"/></div><h3>{c.name}</h3><p>{c.intro}</p><span className="text-link">Discover <ArrowRight size={14}/></span></Link>)}</div></section>
<section className="feature-split"><div className="feature-image"><Image src={img("photo-1600566753086-00f18fb6b3ea")} alt="Warm residential interior inspiration" fill sizes="(max-width:650px) 100vw,55vw"/></div><div className="feature-copy"><p className="eyebrow">VISIT CERAMIC STORY</p><h2>See materials in a different light.</h2><p>Visit our Baner showroom to explore the range, discuss your project and receive personal guidance from the team.</p><Link className="text-link" href="/showroom">Plan your visit <ArrowUpRight size={15}/></Link></div></section>
<section className="section"><SectionHeading eyebrow="THE JOURNAL" title="Ideas to help shape your space." description="Useful starting points for choosing materials, fittings and details for your next project."/><div className="editorial-row">{articles.slice(0,3).map(a=><Link className="editorial-card" href={`/inspiration/${a.slug}`} key={a.slug}><div className="image-tile"><Image src={img(["photo-1600607687939-ce8a6c25118c","photo-1600607687920-4e2a09cf159d","photo-1620626011761-996317b8d101"][articles.indexOf(a)])} alt={a.title} fill sizes="33vw"/></div><p className="eyebrow" style={{marginTop:18}}>{a.category}</p><h3>{a.title}</h3><p>{a.excerpt}</p><span className="text-link">Read the story <ArrowRight size={14}/></span></Link>)}</div><div style={{marginTop:35}}><CTA href="/inspiration">Explore inspiration</CTA></div></section>
<section className="visit-band"><div><p className="eyebrow">COME SEE FOR YOURSELF</p><h2>Let's find the right story for your space.</h2><p>Visit Ceramic Story at Radha Chowk, Baner, Pune. We look forward to helping you explore the possibilities.</p><CTA href="/contact">Plan your visit</CTA></div><div className="visit-details"><div><MapPin size={18}/><span>{site.address}</span></div><div><span>✆</span><span>{site.contacts[0].display}<br/>{site.contacts[1].display}<br/>{site.contacts[2].display}</span></div><div><span>✉</span><span>{site.email}</span></div></div></section></>}
