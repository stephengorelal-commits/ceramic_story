export type BrandCollectionImage = {
  image: string;
  title: string;
  category: string;
  description: string;
};

// Only assets already present in this project and clearly associated with the named brand
// are listed here. Do not infer a manufacturer's model number or product specification.
export const brandCollections: Record<string, BrandCollectionImage[]> = {
  duravit: [
    {
      image: "/images/gallery/sanitaryware/duravit-complete-bathroom-solutions.webp",
      title: "Complete bathroom inspiration",
      category: "Bathroom collections",
      description: "A coordinated bathroom setting featuring sanitaryware and complementary finishes.",
    },
    {
      image: "/images/gallery/sanitaryware/duravit-seamless-bathroom-solutions.webp",
      title: "Contemporary bathroom design",
      category: "Bathroom collections",
      description: "Explore a considered bathroom look and enquire about relevant Duravit collections.",
    },
    {
      image: "/images/gallery/lifestyle/Azure-Duravit.webp",
      title: "Bathroom lifestyle",
      category: "Lifestyle inspiration",
      description: "An editorial bathroom setting for design inspiration.",
    },
  ],
  delta: [
    {
      image: "/images/gallery/faucets/delta-bathroom-fittings-01.webp",
      title: "Bathroom fittings",
      category: "Faucets and fittings",
      description: "Explore bathroom fitting styles and enquire about current Delta options.",
    },
    {
      image: "/images/gallery/faucets/delta-faucets-bath-collections.webp",
      title: "Bath collections",
      category: "Faucets and fittings",
      description: "A visual overview of bathroom faucet and fitting styles.",
    },
    {
      image: "/images/gallery/showers/delta-showering-solutions.webp",
      title: "Showering solutions",
      category: "Showers",
      description: "Explore showering inspiration and ask our team about relevant collections.",
    },
    {
      image: "/images/gallery/faucets/delta-kitchen-faucets-gallery.webp",
      title: "Kitchen faucets",
      category: "Kitchen",
      description: "Kitchen faucet inspiration for contemporary spaces.",
    },
  ],
  geberit: [
    {
      image: "/images/gallery/sanitaryware/geberit-concealed-cistern-solutions.webp",
      title: "Concealed cistern solutions",
      category: "Installation systems",
      description: "Explore concealed installation concepts and enquire about compatible systems.",
    },
  ],
  "huliot-india": [
    {
      image: "/images/gallery/plumbing/huliot-ultra-silent-drainage-system.webp",
      title: "Drainage solutions",
      category: "Plumbing systems",
      description: "Explore drainage system applications and enquire about product information.",
    },
  ],
  kajaria: [
    {
      image: "/images/gallery/tiles/Kajaria.jpg",
      title: "Kajaria tiles",
      category: "Tiles and surfaces",
      description: "Explore tile inspiration and enquire about current designs and formats.",
    },
  ],
  somany: [
    {
      image: "/images/gallery/tiles/Somany.jpg",
      title: "Somany tiles",
      category: "Tiles and surfaces",
      description: "Explore tile inspiration and enquire about current designs and formats.",
    },
  ],
  "agl-tiles": [
    {
      image: "/images/gallery/tiles/AGL Tiles.jpg",
      title: "AGL tiles",
      category: "Tiles and surfaces",
      description: "Explore tile inspiration and enquire about current designs and formats.",
    },
  ],
  nexion: [
    {
      image: "/images/gallery/tiles/Nexion.jpg",
      title: "Nexion surfaces",
      category: "Tiles and surfaces",
      description: "Explore surface inspiration and enquire about current collections.",
    },
  ],
};
