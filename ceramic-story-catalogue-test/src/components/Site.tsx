"use client";
import type {ReactNode} from "react";
import Link from "next/link";
import Image from "next/image";
import {useState} from "react";
import {usePathname} from "next/navigation";
import {Menu, X, ArrowUpRight, ArrowRight, MapPin, Phone, Mail, MessageCircle, ChevronDown, ArrowUp, House} from "lucide-react";
import {motion} from "framer-motion";
import {site} from "@/data/site";
import {categories} from "@/data/catalog";
import {trackEvent} from "@/lib/analytics";
const nav=[{label:"Discover",href:"/"},{label:"Brands",href:"/brands"},{label:"Products",href:"/products"},{label:"Showroom",href:"/showroom"},{label:"Inspiration",href:"/inspiration"}];
export function Header() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const pathname = usePathname();

  const nav = [
    { label: "Discover", href: "/" },
    { label: "Brands", href: "/brands" },
    { label: "Products", href: "/products" },
    { label: "Showroom", href: "/showroom" },
    { label: "Inspiration", href: "/inspiration" },
    { label: "Our Story", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="site-header">
      <div className="topline">
        <span>CURATED MATERIALS. CONSIDERED SPACES.</span>
        <span>BANER, PUNE · INDIA</span>
      </div>

      <div className="nav-wrap">
        <Link href="/" className="header-brand" aria-label="Ceramic Story home">
          <Image
            src="/images/Logo/logo.png"
            alt="Ceramic Story"
            width={2172}
            height={724}
            priority
            className="header-brand-image"
          />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((n) => (
            <div className={`nav-item ${n.label === "Products" ? "nav-products" : ""}`} key={n.href}>
              <Link
                href={n.href}
                className={isActive(n.href) ? "active" : ""}
                aria-current={isActive(n.href) ? "page" : undefined}
              >
                {n.label}
                {n.label === "Products" && <ChevronDown size={13} />}
              </Link>

              {n.label === "Products" && (
                <div className="products-dropdown">
                  <div className="dropdown-heading">EXPLORE OUR COLLECTIONS</div>
                  <div className="dropdown-grid">
                    {categories.map((category) => (
                      <Link key={category.slug} href={`/products/${category.slug}`}>
                        {category.name}
                        <ArrowUpRight size={13} />
                      </Link>
                    ))}
                  </div>
                  <Link href="/products" className="dropdown-all">
                    View all products <ArrowRight size={14} />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="nav-actions">
          <Link href="/contact" className="nav-cta">
            Enquire now <ArrowUpRight size={14} />
          </Link>
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {nav.map((n) => (
            <div className="mobile-nav-item" key={n.href}>
              <div className="mobile-nav-row">
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={isActive(n.href) ? "active" : ""}
                >
                  {n.label}
                </Link>
                {n.label === "Products" && (
                  <button
                    className="mobile-submenu-toggle"
                    onClick={() => setProductsOpen(!productsOpen)}
                    aria-label="Toggle product categories"
                    aria-expanded={productsOpen}
                  >
                    <ChevronDown size={18} />
                  </button>
                )}
              </div>
              {n.label === "Products" && productsOpen && (
                <div className="mobile-product-links">
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/products/${category.slug}`}
                      onClick={() => setOpen(false)}
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

        </nav>
      )}
    </header>
  );
}
export function Footer(){return <footer className="footer"><div className="footer-main"><div><Link href="/" className="footer-brand" aria-label="Ceramic Story home">
  <Image
    src="/images/Logo/logo.png"
    alt="Ceramic Story"
    width={2172}
    height={724}
    className="footer-brand-image"
  />
</Link><p className="footer-tag">Where Every Space Finds Its Story.</p><p className="muted">Thoughtfully curated tiles, bathware, sanitaryware and home solutions in Baner, Pune.</p></div><div><p className="footer-label">EXPLORE</p><Link href="/about">Our story</Link><Link href="/brands">Brands</Link><Link href="/products">Products</Link><Link href="/showroom">Showroom</Link><Link href="/gallery">Gallery</Link><Link href="/inspiration">Inspiration</Link></div><div><p className="footer-label">VISIT & CONNECT</p><p>{site.address}</p><a href={`mailto:${site.email}`}>{site.email}</a>{site.contacts.map((c,i)=><a key={i} href={`tel:${c.phone}`} onClick={()=>trackEvent("phone_click",{contact:c.role})}>{c.display}</a>)}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} CERAMIC STORY. All rights reserved.</span><div><Link href="/privacy-policy">Privacy</Link><Link href="/terms-and-conditions">Terms</Link></div><span className="footer-signature">
  <span className="footer-signature-label">WEBSITE DESIGN &amp; DEVELOPMENT</span>
  <span className="footer-maker">Crafted by <strong>Stephen Gorelal</strong></span>
  <a className="footer-maker-phone" href="tel:8888099145">8888099145</a>
</span></div></footer>}
export function FloatingActions() {
  const pathname = usePathname();

  return (
    <>
      {pathname !== "/" && (
        <Link href="/" className="home-shortcut" aria-label="Back to Ceramic Story homepage" title="Back to Home">
          <House size={17} />
          <span>Home</span>
        </Link>
      )}
      <button
        className="back-top"
        aria-label="Back to top"
        onClick={() => window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        })}
      >
        <ArrowUp size={17} />
      </button>
      <a
        className="float-whatsapp"
        href="https://wa.me/919175500000?text=Hello%20Ceramic%20Story%2C%20I%20would%20like%20to%20enquire."
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Ceramic Story"
        onClick={() => trackEvent("whatsapp_click", {contact: "Manoj"})}
      >
        <MessageCircle size={21} />
      </a>
      <a className="mobile-call" href="tel:+919175500000" onClick={() => trackEvent("phone_click", {contact: "Manoj"})}>
        <Phone size={17} /> Call showroom
      </a>
    </>
  );
}
export function PageIntro({eyebrow,title,description,image}:{eyebrow:string;title:string;description:string;image:string}){return <section className="page-intro"><div className="page-intro-copy"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div><div className="page-intro-image"><Image src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=1500&q=85`} alt="Architectural interior detail" fill priority sizes="(max-width: 800px) 100vw, 55vw"/></div></section>}
export function SectionHeading({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}){return <motion.div className="section-heading" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.65,ease:"easeOut"}}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description&&<p>{description}</p>}</motion.div>}
export function CTA({href,children,light=false}:{href:string;children:ReactNode;light?:boolean}){return <Link href={href} onClick={()=>{if(href==="/showroom")trackEvent("showroom_visit_click",{placement:"cta"});}} className={`button ${light?"button-light":""}`}>{children}<ArrowUpRight size={16}/></Link>}

export function DirectionsLink({href,children}:{href:string;children:ReactNode}){return <a href={href} target="_blank" rel="noreferrer" onClick={()=>trackEvent("directions_click",{placement:"showroom"})}>{children}</a>}
