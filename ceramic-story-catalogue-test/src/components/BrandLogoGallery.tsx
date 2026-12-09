import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brands } from "@/data/catalog";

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

export default function BrandLogoGallery() {
  const availableBrands = brands.filter((brand) => logoFiles[brand.name]);

  return (
    <section className="brands-band">
      <div className="brand-gallery-heading">
        <p className="eyebrow">OUR BRAND COLLECTION</p>
        <h2>Recognised names. Distinctive design.</h2>
        <p>
          Explore a considered collection of brands across bathroom,
          surfaces, kitchen and contemporary home solutions.
        </p>
      </div>

      <div className="brand-logo-grid">
        {availableBrands.map((brand) => (
          <Link
            href={`/brands/${brand.slug}`}
            className={`brand-logo-card ${brand.slug === "roca" ? "brand-logo-card-roca" : ""}`}
            key={brand.slug}
            aria-label={`Explore ${brand.name}`}
          >
            <div className="brand-logo-image">
              <Image
                src={`/images/brands/${logoFiles[brand.name]}`}
                alt={`${brand.name} logo`}
                fill
                sizes="(max-width: 650px) 44vw, (max-width: 900px) 28vw, 21vw"
              />
            </div>
            <span className="brand-logo-name">{brand.name}</span>
            <ArrowUpRight className="brand-logo-arrow" size={15} />
          </Link>
        ))}
      </div>

      <div className="brand-gallery-footer">
        <Link href="/brands" className="brand-gallery-link">
          Explore all brands <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
