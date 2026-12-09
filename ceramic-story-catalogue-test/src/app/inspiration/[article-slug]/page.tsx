import Image from "next/image";
import { notFound } from "next/navigation";
import { articles, articleImages } from "@/data/catalog";
import { CTA } from "@/components/Site";

export function generateStaticParams() {
  return articles.map((article) => ({ "article-slug": article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{"article-slug": string}>;
}) {
  const { "article-slug": slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return {
    alternates: { canonical: `/inspiration/${slug}` },
    title: article?.title || "Inspiration",
    description: article?.excerpt,
  };
}

export default async function Article({
  params,
}: {
  params: Promise<{"article-slug": string}>;
}) {
  const { "article-slug": slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const image = articleImages[article.slug] || "/images/gallery/lifestyle/lifestyles02.webp";

  return (
    <>
      <section className="page-intro article-hero">
        <div className="page-intro-copy">
          <p className="eyebrow">THE JOURNAL · {article.category}</p>
          <h1>{article.title}</h1>
          <p>{article.excerpt}</p>
        </div>
        <div className="page-intro-image">
          <Image
            src={image}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 800px) 100vw, 55vw"
          />
        </div>
      </section>
      <article className="content-section article-layout">
        <p className="lead">{article.excerpt}</p>
        {article.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <p>
          Every project has its own requirements. Explore relevant categories
          at Ceramic Story and speak with the showroom team before making
          product decisions.
        </p>
        <CTA href="/contact">Discuss your project</CTA>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            publisher: { "@type": "Organization", name: "CERAMIC STORY" },
          }),
        }}
      />
    </>
  );
}
