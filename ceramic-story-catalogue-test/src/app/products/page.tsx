
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, brands } from "@/data/catalog";
import { products } from "@/data/products";
import { PageIntro } from "@/components/Site";
import BrandLogoGallery from "@/components/BrandLogoGallery";

export const metadata = {
  alternates: { canonical: "/products" },
  title: "Products & Categories",
  description:
    "Explore premium tiles, bathrooms, kitchen and lifestyle collections at Ceramic Story, Baner Pune.",
};

const lifestyleGallery = [
  {
    title: "Complete Bathroom Spaces",
    subtitle: "Tiles, sanitaryware and refined fittings",
    category: "Bathroom Lifestyle",
    image: "/images/gallery/lifestyle/Azure-Duravit.webp",
    href: "/products/sanitaryware",
    size: "large",
  },
  {
    title: "The Art of Showering",
    subtitle: "Thoughtfully designed shower experiences",
    category: "Showering",
    image: "/images/gallery/showers/delta-showering-solutions.webp",
    href: "/products/showers",
    size: "small",
  },
  {
    title: "Surfaces That Set the Mood",
    subtitle: "Explore textures and tile combinations",
    category: "Tiles & Surfaces",
    image: "/images/gallery/tiles/ceramic-story-premium-tiles-showroom.webp",
    href: "/products/premium-tiles",
    size: "small",
  },
  {
    title: "A Seamless Bathroom",
    subtitle: "Contemporary bathroom design",
    category: "Bathroom Design",
    image: "/images/gallery/sanitaryware/duravit-seamless-bathroom-solutions.webp",
    href: "/products/sanitaryware",
    size: "large",
  },


  {
    title: "Details That Complete the Space",
    subtitle: "Faucets, finishes and carefully selected fittings",
    category: "Bathroom Fittings",
    image: "/images/gallery/faucets/delta-bathroom-fittings-01.webp",
    href: "/products/faucets-and-mixers",
    size: "small",
  },
  {
    title: "Behind the Beautiful Bathroom",
    subtitle: "Concealed systems and intelligent installation",
    category: "Installation Solutions",
    image: "/images/gallery/sanitaryware/geberit-concealed-cistern-solutions.webp",
    href: "/products/plumbing-solutions",
    size: "small",
  },
];

const localCategoryImages: Record<string, string> = {
  "premium-tiles":
    "/images/gallery/tiles/ceramic-story-premium-tiles-showroom.webp",
  sanitaryware:
    "/images/gallery/sanitaryware/duravit-complete-bathroom-solutions.webp",
  "faucets-and-mixers":
    "/images/gallery/faucets/delta-bathroom-fittings-01.webp",
  showers:
    "/images/gallery/showers/delta-showering-solutions.webp",
  "plumbing-solutions":
    "/images/gallery/plumbing/huliot-ultra-silent-drainage-system.webp",
  "home-lifestyle-solutions":
    "/images/gallery/lifestyle/lifestyles02.webp",
};

export default function Products() {
  return (
    <>
      <PageIntro
        eyebrow="PRODUCT COLLECTIONS"
        title="Explore the possibilities."
        description="Discover thoughtfully selected products and inspiring spaces for bathrooms, kitchens and contemporary living."
        image="photo-1600607687920-4e2a09cf159d"
      />

      <section className="lifestyle-section">
        <div className="lifestyle-heading">
          <p className="eyebrow">DESIGNED AROUND THE WAY YOU LIVE</p>
          <h2>Spaces that tell a story.</h2>
          <p>
            Imagine the complete space. From beautiful surfaces and elegant
            sanitaryware to showers, fittings and finishing details, discover
            how every element comes together.
          </p>
        </div>

        <div className="lifestyle-grid">
          {lifestyleGallery.map((item, index) => (
            <Link
              href={item.href}
              className={`lifestyle-card lifestyle-card-${item.size}`}
              key={item.title}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 60vw"
                priority={index < 2}
              />
              <div className="lifestyle-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
                <span className="lifestyle-link">
                  Explore collection <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="lifestyle-heading">
          <p className="eyebrow">OUR PRODUCT CATALOGUE</p>
          <h2>Discover every detail.</h2>
          <p>
            Explore thoughtfully selected products from our curated brand
            portfolio for bathrooms, kitchens and contemporary living.
          </p>
        </div>

        {products.length > 0 ? (
          <div className="brand-product-grid">
            {products.map((product) => {
              const brand = brands.find(
                (item) => item.slug === product.brandSlug
              );

              return (
                <article className="brand-product-card" key={product.id}>
                  <div className="brand-product-image">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="(max-width:650px) 100vw, (max-width:1000px) 50vw, 33vw"
                    />
                  </div>
                  <div className="brand-product-copy">
                    <p className="eyebrow">{brand?.name || product.brandSlug}</p>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <Link
                      className="text-link"
                      href={`/product/${product.slug}`}
                    >
                      View product details <ArrowUpRight size={14} />
                    </Link>
                    <Link
                      className="text-link"
                      href={`/contact?brand=${encodeURIComponent(
                        brand?.name || product.brandSlug
                      )}&interest=${encodeURIComponent(product.name)}`}
                    >
                      Enquire about this product <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="brand-collection-empty">
            <p>Our product catalogue is being prepared.</p>
            <p>
              Contact our showroom team to explore available brands,
              collections and product options.
            </p>
            <Link className="text-link" href="/contact">
              Enquire with our team <ArrowUpRight size={14} />
            </Link>
          </div>
        )}
      </section>

      <section className="content-section product-category-section">
        <div className="lifestyle-heading">
          <p className="eyebrow">EXPLORE BY CATEGORY</p>
          <h2>Find every detail.</h2>
          <p>
            Explore individual product categories and discover solutions for
            every part of your space.
          </p>
        </div>

        <div className="catalog-grid">
          {categories.map((category) => {
            const image =
              localCategoryImages[category.slug] || category.image;

            return (
              <Link
                href={`/products/${category.slug}`}
                className="catalog-card"
                key={category.slug}
              >
                <div className="image-tile">
                  <Image
                    src={
                      image.startsWith("/")
                        ? image
                        : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=900&q=85`
                    }
                    alt={category.name}
                    fill
                    sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  />
                </div>
                <div className="catalog-copy">
                  <p className="pill">PRODUCT CATEGORY</p>
                  <h3>{category.name}</h3>
                  <p>{category.intro}</p>
                  <span className="text-link">
                    Explore category <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <BrandLogoGallery />
    </>
  );
}
