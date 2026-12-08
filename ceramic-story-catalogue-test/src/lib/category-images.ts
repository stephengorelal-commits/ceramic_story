import fs from "node:fs";
import path from "node:path";

const CATEGORY_FOLDERS: Record<string, string> = {
  "premium-tiles": "Tiles",
  "sanitaryware": "Sanitaryware",
  "wash-basins": "Wash-Basins",
  "faucets-and-mixers": "Faucets-Mixers",
  "showers": "Showers",
  "bathtubs": "Bathtubs",
  "bathroom-furniture": "Bathroom-Furniture",
  "bathroom-accessories": "Bathroom-Accessories",
  "kitchen-sinks": "Kitchen-Sinks",
  "kitchen-faucets": "Kitchen-Faucets",
  "digital-door-locks": "Digital-Locks",
  "plumbing-solutions": "Plumbing-Solutions",
  "home-lifestyle-solutions": "Home-Lifestyle-Solutions",
};

export type CategoryImage = {
  src: string;
  title: string;
};

export type CategoryImageCollection = {
  hero: string | null;
  images: CategoryImage[];
};

function makeTitle(filename: string): string {
  return path
    .parse(filename)
    .name
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function getCategoryImages(
  categorySlug: string
): CategoryImageCollection {
  const folder = CATEGORY_FOLDERS[categorySlug];

  if (!folder) {
    return { hero: null, images: [] };
  }

  const publicFolder = path.join(
    process.cwd(),
    "public",
    "images",
    "Productsimages",
    folder
  );

  if (!fs.existsSync(publicFolder)) {
    return { hero: null, images: [] };
  }

  const files = fs
    .readdirSync(publicFolder)
    .filter((filename) => /\.(jpe?g|png|webp)$/i.test(filename))
    .sort((a, b) => a.localeCompare(b));

  const heroFile = files.find(
    (filename) => path.parse(filename).name.toLowerCase() === "brandhero"
  );

  const images = files
    .filter(
      (filename) => path.parse(filename).name.toLowerCase() !== "brandhero"
    )
    .map((filename) => ({
      src: `/images/Productsimages/${folder}/${filename}`,
      title: makeTitle(filename),
    }));

  return {
    hero: heroFile
      ? `/images/Productsimages/${folder}/${heroFile}`
      : null,
    images,
  };
}
