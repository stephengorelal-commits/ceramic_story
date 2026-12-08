import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { categories, brands } from "@/data/catalog";
import { getProductsByCategory } from "@/data/products";
import { getCategoryImages } from "@/lib/category-images";
import { CTA } from "@/components/Site";
import PageEvent from "@/components/PageEvent";

export function generateStaticParams() {
  return categories.map((c) => ({ "category-slug": c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ "category-slug": string }>;
}) {
  const { "category-slug": slug } = await params;
  const c = categories.find((x) => x.slug === slug);

  return {
    alternates: { canonical: `/products/${slug}` },
    title: c?.name || "Category",
    description: c?.intro,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ "category-slug": string }>;
}) {
  const { "category-slug": slug } = await params;
  const c = categories.find((x) => x.slug === slug);

  if (!c) notFound();

  const related = brands.filter(
    (b) =>
      b.categories.some(
        (x) => x.toLowerCase().replaceAll(" ", "-") === slug
      ) ||
      (slug === "premium-tiles" && b.group.includes("Tiles"))
  );

  const collection = getCategoryImages(slug);
  const categoryProducts = getProductsByCategory(slug);

  const heroImage =
    collection.hero ||
    `https://images.unsplash.com/${c.image}?auto=format&fit=crop&w=1500&q=85`;

  return (
    <>
      <PageEvent type="category_interaction" value={c.name} />

      <section className="page-intro">
        <div className="page-intro-copy">
          <p className="eyebrow">EXPLORE PRODUCTS</p>
          <h1>{c.name}</h1>
          <p>{c.intro}</p>
          <CTA href="/contact">Enquire now</CTA>
        </div>

        <div className="page-intro-image">
          <Image
            src={heroImage}
            alt={`${c.name} collection`}
            fill
            priority
            sizes="(max-width: 650px) 100vw, 55vw"
          />
        </div>
      </section>

      <section className="content-section">
        <div className="prose">
          <p>
            Choosing the right solution is about more than appearance.
            Consider the scale of the space, how it will be used,
            installation requirements, maintenance and how each material
            works with the rest of the design.
          </p>
          <p>
            Visit the Ceramic Story showroom to explore relevant options
            and speak with our team. Product models, specifications and
            availability should be confirmed for each enquiry.
          </p>
        </div>

        <section className="category-collections" style={{ marginTop: 65 }}>
          <p className="eyebrow">OUR PRODUCT SELECTION</p>
          <h2 className="brand-collection-title">
            {c.name} collection.
          </h2>

          {collection.images.length > 0 ? (
            <div className="brand-product-grid">
              {collection.images.map((item) => (
                <article className="brand-product-card" key={item.src}>
                  <div className="brand-product-image">
                    <Image
                      src={item.src}
                      alt={`${item.title} - ${c.name}`}
                      fill
                      sizes="(max-width:650px) 100vw, (max-width:1000px) 50vw, 33vw"
                    />
                  </div>

                  <div className="brand-product-copy">
                    <p className="eyebrow">{c.name}</p>
                    <h3>{item.title}</h3>
                    <p>
                      Explore our {item.title.toLowerCase()} collection
                      at Ceramic Story.
                    </p>
                    <Link
                      className="text-link"
                      href={`/contact?interest=${encodeURIComponent(
                        `${c.name} - ${item.title}`
                      )}`}
                    >
                      Enquire about this collection
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : categoryProducts.length > 0 ? (
            <div className="brand-product-grid">
              {categoryProducts.map((product) => {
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
                      <p className="eyebrow">{product.name}</p>
                      <h3>{brand?.name || product.name}</h3>
                      <p>{product.description}</p>
                      <Link
                        className="text-link"
                        href={`/product/${product.slug}`}
                      >
                        View product details
                        <ArrowUpRight size={14} />
                      </Link>
                      <Link
                        className="text-link"
                        href={`/contact?brand=${encodeURIComponent(
                          brand?.name || product.brandSlug
                        )}&interest=${encodeURIComponent(product.name)}`}
                      >
                        Enquire about this product
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="brand-collection-empty">
              <p>
                Our {c.name.toLowerCase()} product selection is being
                prepared.
              </p>
              <CTA href="/contact">Enquire about {c.name}</CTA>
            </div>
          )}
        </section>

        <p className="eyebrow" style={{ marginTop: 55 }}>
          RELATED BRAND PORTFOLIO
        </p>

        <div className="brand-list">
          {(related.length ? related : brands.slice(0, 6)).map((b) => (
            <Link href={`/brands/${b.slug}`} key={b.slug}>
              {b.name}
              <ArrowUpRight size={15} />
            </Link>
          ))}
        </div>

        <div style={{ marginTop: 40 }}>
          <CTA href="/contact">Discuss your project</CTA>
        </div>
      </section>
    </>
  );
}
