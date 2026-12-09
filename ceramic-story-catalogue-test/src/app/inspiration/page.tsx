import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { articles, articleImages } from "@/data/catalog";
import { PageIntro } from "@/components/Site";

export const metadata = {
  alternates: { canonical: "/inspiration" },
  title: "Inspiration & Guides",
  description: "Read useful guides on bathroom tiles, fittings, wash basins, kitchen design and smart home details.",
};

export default function Inspiration() {
  return (
    <>
      <PageIntro
        eyebrow="THE JOURNAL"
        title="Ideas for considered spaces."
        description="Practical guidance and fresh perspectives on the materials, fittings and details that shape a home."
        image="photo-1600607687920-4e2a09cf159d"
      />
      <section className="content-section inspiration-editorial">
        <div className="catalog-grid">
          {articles.map((article) => (
            <Link
              href={`/inspiration/${article.slug}`}
              className="catalog-card"
              key={article.slug}
            >
              <div className="image-tile">
                <Image
                  src={articleImages[article.slug] || "/images/gallery/lifestyle/lifestyles02.webp"}
                  alt={article.title}
                  fill
                  sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />
              </div>
              <div className="catalog-copy">
                <p className="pill">{article.category}</p>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <span className="text-link">Read article <ArrowUpRight size={14} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
