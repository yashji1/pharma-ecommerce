import catalog from "../../shared/catalog.json";
import { rupeesToPaise } from "../../shared/pricing.js";

import laLaCapsules from "../assets/images/products/la-la-capsules.png";
import laLaDrops from "../assets/images/products/la-la-drops.png";
import utiferSrTablet from "../assets/images/products/utifer-sr-tablet.png";
import fertivaFTablet from "../assets/images/products/fertiva-f-tablet.png";
import fertivaMTablet from "../assets/images/products/fertiva-m-tablet.png";
import lNineTablet from "../assets/images/products/l-nine-tablet.png";
import usoclavLb625Tablet from "../assets/images/products/usoclav-lb-625-tablet.png";
import usokastLTablet from "../assets/images/products/usokast-l-tablet.png";
import usokastLKidTablet from "../assets/images/products/usokast-l-kid-tablet.png";
import usospasMfTablet from "../assets/images/products/usospas-mf-tablet.png";
import ucefOTablet from "../assets/images/products/ucef-o-tablet.png";
import usovitTablet from "../assets/images/products/usovit-tablet.png";

export const categories = [
  "All",
  "Tablet",
  "Capsule",
  "Syrup",
  "Suspension",
  "Sachet",
  "Drops",
];

const images = {
  "utifer-sr-tablet": utiferSrTablet,
  "usokast-l-tablet": usokastLTablet,
  "usokast-l-kid-tablet": usokastLKidTablet,
  "l-nine-tablet": lNineTablet,
  "usospas-mf-tablet": usospasMfTablet,
  "ucef-o-tablet": ucefOTablet,
  "usoclav-lb-625-tablet": usoclavLb625Tablet,
  "la-la-capsule": laLaCapsules,
  "la-la-drops": laLaDrops,
  "fertiva-f-tablet": fertivaFTablet,
  "fertiva-m-tablet": fertivaMTablet,
  "usovit-tablet": usovitTablet,
};

export const products = catalog.map((item, index) => ({
  id: index + 1,
  slug: item.slug,
  name: item.name,
  category: item.category,
  pricePaise: rupeesToPaise(item.price),
  image: images[item.slug] ?? null,
  description:
    "A quality-assured pharmaceutical formulation manufactured under strict quality control standards.",
}));

export const productsBySlug = new Map(products.map((p) => [p.slug, p]));

export const featuredProducts = [
  ...products.filter((p) => p.image),
  ...products.filter((p) => !p.image),
].slice(0, 8);

export const productCategories = [
  { name: "Tablets", slug: "tablet", description: "Dependable tablet formulations across therapeutic areas." },
  { name: "Capsules", slug: "capsule", description: "Precisely dosed capsules for consistent therapeutic action." },
  { name: "Syrups", slug: "syrup", description: "Palatable liquid formulations for fast relief." },
  { name: "Suspensions", slug: "suspension", description: "Stable oral suspensions for all age groups." },
];
