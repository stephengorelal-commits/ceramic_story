import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { brands, categories } from "@/data/catalog";
import { getProductBySlug, products } from "@/data/products";
import { CTA } from "@/components/Site";

export function generateStaticParams() {
  return products.map((product) => ({
    "product-slug": product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ "product-slug": string }>;
}) {
  const { "product-slug": slug } = await params;
  const product = getProductBySlug(slug);

  return {
    alternates: { canonical: `/product/${slug}` },
    title: product
      ? `${product.name} | Ceramic Story`
      : "Product not found | Ceramic Story",
    description: product?.description || "Explore products at Ceramic Story, Baner Pune.",
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ "product-slug": string }>;
}) {
  const { "product-slug": slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const brand = brands.find((item) => item.slug === product.brandSlug);
  const category = categories.find(
    (item) => item.slug === product.categorySlug
  );

  const enquiryUrl = `/contact?brand=${encodeURIComponent(
    brand?.name || product.brandSlug
  )}&interest=${encodeURIComponent(product.name)}`;

  return (
    <>
      <section className="content-section">
        <Link className="text-link" href="/products">
          <ArrowLeft size={15} />
          Back to products
        </Link>

        <div className="product-detail-layout">
          <div className="product-detail-gallery">
            {product.images.length > 0 ? (
              <>
                <div className="product-detail-main-image">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 800px) 100vw, 55vw"
                  />
                </div>

                {product.images.length > 1 && (
                  <div className="product-detail-thumbnails">
                    {product.images.slice(1).map((image, index) => (
                      <div className="product-detail-thumbnail" key={image}>
                        <Image
                          src={image}
                          alt={`${product.name} view ${index + 2}`}
                          fill
                          sizes="(max-width: 650px) 40vw, 18vw"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="product-detail-image-placeholder">
                <span className="eyebrow">CERAMIC STORY</span>
                <p>{product.name}</p>
                <span>Product imagery coming soon</span>
              </div>
            )}
          </div>

          <div className="product-detail-info">
            <p className="eyebrow">PRODUCT DETAILS</p>
            <h1>{product.name}</h1>

            {brand && (
              <p className="product-detail-brand">
                By{" "}
                <Link href={`/brands/${brand.slug}`}>
                  {brand.name} <ArrowUpRight size={14} />
                </Link>
              </p>
            )}

            <p className="product-detail-description">
              {product.description}
            </p>

            {category && (
              <p className="product-detail-category">
                Category:{" "}
                <Link href={`/products/${category.slug}`}>
                  {category.name}
                </Link>
              </p>
            )}

            <CTA href={enquiryUrl}>Enquire about this product</CTA>

            {product.specifications &&
              Object.keys(product.specifications).length > 0 && (
                <div className="product-detail-specs">
                  <p className="eyebrow">PRODUCT SPECIFICATIONS</p>
                  <dl>
                    {Object.entries(product.specifications).map(
                      ([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      )
                    )}
                  </dl>
                </div>
              )}

            <p className="product-detail-note">
              Product details, specifications and availability should be
              confirmed with the Ceramic Story showroom team.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
