"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  { src: "/images/gallery/lifestyle/Azure-Duravit.webp", alt: "Contemporary bathroom lifestyle inspiration" },
  { src: "/images/gallery/sanitaryware/duravit-complete-bathroom-solutions.webp", alt: "Complete bathroom collection inspiration" },
  { src: "/images/gallery/faucets/delta-bathroom-fittings-01.webp", alt: "Bathroom faucet and fitting inspiration" },
  { src: "/images/gallery/showers/delta-showering-solutions.webp", alt: "Showering solutions inspiration" },
  { src: "/images/gallery/tiles/ceramic-story-premium-tiles-showroom.webp", alt: "Premium tile and surface showroom inspiration" },
  { src: "/images/gallery/sanitaryware/Bathtubs.webp", alt: "Bathtub and bathing space inspiration" },
  { src: "/images/gallery/plumbing/huliot-ultra-silent-drainage-system.webp", alt: "Plumbing and drainage system visual" },
  { src: "/images/gallery/sanitaryware/geberit-concealed-cistern-solutions.webp", alt: "Concealed cistern installation concept" },
  { src: "/images/gallery/faucets/delta-kitchen-faucets-gallery.webp", alt: "Kitchen faucet inspiration" },
];

export default function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((v) => v === null ? 0 : (v + 1) % images.length);
      if (e.key === "ArrowLeft") setActive((v) => v === null ? 0 : (v - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <div className="gallery-grid">
        {images.map((item, i) => (
          <button className="image-tile gallery-button" key={item.src} onClick={() => setActive(i)} aria-label={`Open ${item.alt}`}>
            <Image src={item.src} alt={item.alt} fill sizes="(max-width:650px) 100vw, 33vw" />
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={() => setActive(null)}>
          <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close image"><X /></button>
          <button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); setActive((active - 1 + images.length) % images.length); }} aria-label="Previous image"><ChevronLeft /></button>
          <div className="lightbox-image" onClick={(e) => e.stopPropagation()}>
            <Image src={images[active].src} alt={images[active].alt} fill sizes="90vw" />
          </div>
          <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); setActive((active + 1) % images.length); }} aria-label="Next image"><ChevronRight /></button>
          <span className="lightbox-count">{active + 1} / {images.length}</span>
        </div>
      )}
    </>
  );
}
