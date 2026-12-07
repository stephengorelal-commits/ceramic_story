import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { brands } from "@/data/catalog";
import { getProductsByBrand } from "@/data/products";
import { brandCollections } from "@/data/brand-collections";
import { suppliedBrandHeroImages, suppliedBrandImages } from "@/data/brand-product-images";
import { CTA } from "@/components/Site";
import PageEvent from "@/components/PageEvent";

const logoFiles: Record<string, string> = {
  "DURAVIT": "duravit.png",
  "DELTA": "delta.png",
  "BRIZO": "brizo.png",
  "hansgrohe": "hansgrohe.png",
  "SCHELL": "schell.png",
  "GEBERIT": "geberit.png",
  "GROHE": "grohe.png",
  "Huliot India": "huliot-india.png",
  "Roca": "roca.png",
  "Jaquar": "jaquar.png",
  "Kajaria": "kajaria.png",
  "SOMANY": "somany.png",
  "AGL Tiles": "agl-tiles.png",
  "Nexion": "nexion.png",
  "Johnson Tiles": "johnson-tiles.png",
  "Carysil": "carysil.png",
  "Franke": "franke.png",
  "Nirali": "nirali.png",
  "Panasonic": "panasonic.png",
  "Yale": "yale.png",
  "Saint-Gobain": "saint-gobain.png",
};

export function generateStaticParams() {
  return brands.map((brand) => ({
    "brand-slug": brand.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ "brand-slug": string }>;
}) {
  const { "brand-slug": slug } = await params;
  const brand = brands.find((item) => item.slug === slug);

  return {
    alternates: { canonical: `/brands/${slug}` },
    title: brand ? `${brand.name} | Brand Portfolio` : "Brand not found",
    description: brand?.intro,
  };
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ "brand-slug": string }>;
}) {
  const { "brand-slug": slug } = await params;
  const brand = brands.find((item) => item.slug === slug);

  if (!brand) notFound();

  const collection =
    suppliedBrandImages[brand.slug] || brandCollections[brand.slug];
  const heroImage = suppliedBrandHeroImages[brand.slug] || collection?.[0]?.image;
  const productsForBrand = getProductsByBrand(brand.slug);
  const logoFile = logoFiles[brand.name];

  return (
    <>
      <PageEvent type="brand_page_view" value={brand.name} />

      <div className="brand-back-link"><Link href="/brands">← Back to All Brands</Link></div>

      <section className="brand-page-intro">
        <div className="brand-page-banner">
          {heroImage ? (
            <Image
              src={heroImage}
              alt={`${brand.name} brand banner`}
              width={1672}
              height={330}
              priority
              sizes="100vw"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          ) : logoFile ? (
            <Image
              src={`/images/brands/${logoFile}`}
              alt={`${brand.name} logo`}
              width={400}
              height={200}
              style={{ width: "100%", height: "auto", objectFit: "contain" }}
            />
          ) : (
            <div className="brand-intro-name">
              <span className="eyebrow">CERAMIC STORY COLLECTION</span>
              <span>{brand.name}</span>
            </div>
          )}
        </div>

        <div className="brand-page-copy">
          <p className="eyebrow">{brand.group}</p>
          <h1>{brand.name}</h1>
          <p>{brand.intro}</p>
          <CTA href={`/contact?brand=${encodeURIComponent(brand.name)}`}>
            Enquire about this brand
          </CTA>
        </div>
      </section>

      <section className="content-section">
        <p className="eyebrow">EXPLORE THE COLLECTION</p>
        <h2 className="brand-collection-title">
          Discover {brand.name}.
        </h2>

        {productsForBrand.length ? (
          <div className="brand-product-grid">
            {productsForBrand.map((product) => (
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
                  <p className="eyebrow">{product.categorySlug.replaceAll("-", " ")}</p>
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
                    href={`/contact?brand=${encodeURIComponent(brand.name)}&interest=${encodeURIComponent(product.name)}`}
                  >
                    Enquire about this product <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : collection?.length ? (
          <div className="brand-product-grid">
            {collection.map((item) => (
              <article className="brand-product-card" key={item.image}>
                <div className="brand-product-image">
                  <Image
                    src={item.image}
                    alt={`${brand.name} — ${item.title}`}
                    fill
                    sizes="(max-width:650px) 100vw, (max-width:1000px) 50vw, 33vw"
                  />
                </div>

                <div className="brand-product-copy">
                  <p className="eyebrow">{item.category}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link
                    className="text-link"
                    href={`/contact?brand=${encodeURIComponent(
                      brand.name
                    )}&interest=${encodeURIComponent(item.category)}`}
                  >
                    Enquire about this collection <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="brand-collection-empty">
            <p>We are preparing the visual collection for this brand.</p>
            <p>
              Contact our showroom team to enquire about product ranges,
              catalogues and current availability.
            </p>
            <CTA href={`/contact?brand=${encodeURIComponent(brand.name)}`}>
              Request {brand.name} information
            </CTA>
          </div>
        )}

        <p className="eyebrow" style={{ marginTop: 65 }}>
          RELATED CATEGORIES
        </p>

        <div className="brand-list">
          {brand.categories.map((category) => (
            <Link
              href={`/products/${category.toLowerCase().replaceAll(" ", "-")}`}
              key={category}
            >
              {category}
              <ArrowUpRight size={15} />
            </Link>
          ))}
        </div>

        <div className="prose" style={{ marginTop: 55 }}>
          <p>
            Product ranges, specifications, models and availability may vary.
            Contact Ceramic Story for current information about the collections
            relevant to your project.
          </p>
          <p>
            Ceramic Story presents this brand as part of its multi-brand
            portfolio. No authorised dealership, exclusivity or formal brand
            affiliation is implied.
          </p>
        </div>

        <CTA href={`/contact?brand=${encodeURIComponent(brand.name)}`}>
          Speak with our team
        </CTA>
      </section>
    </>
  );
}
