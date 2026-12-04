import { slugify } from "../utils/slugify";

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

const raw = [
  { name: "USONAC-SP Tablet", category: "Tablet" },
  { name: "USONAC-P Tablet", category: "Tablet" },
  { name: "APIUS Syrup", category: "Syrup" },
  { name: "RAB-D DSR Capsule", category: "Capsule" },
  { name: "UTIFER-SR Tablet", category: "Tablet", image: utiferSrTablet },
  { name: "KOFFCET-D Cough Syrup", category: "Syrup" },
  { name: "KOFFCET-A Syrup", category: "Syrup" },
  { name: "REBWIBE 20mg Tablet", category: "Tablet" },
  { name: "USOKAST-L Tablet", category: "Tablet", image: usokastLTablet },
  { name: "USOKAST-L Kid Tablet", category: "Tablet", image: usokastLKidTablet },
  { name: "URSOWIBE 300 Tablet", category: "Tablet" },
  { name: "RABWIBE-O Tablet", category: "Tablet" },
  { name: "RABWIBE-L Capsule", category: "Capsule" },
  { name: "USOGEL-A Suspension", category: "Suspension" },
  { name: "MESAWIBE Sachet", category: "Sachet" },
  { name: "RASICA-OZ Suspension", category: "Suspension" },
  { name: "RASICA-OZ Tablet", category: "Tablet" },
  { name: "RASICA-OZ Dry Syrup", category: "Syrup" },
  { name: "L-NINE Tablet", category: "Tablet", image: lNineTablet },
  { name: "MEFINA PLUS Suspension", category: "Suspension" },
  { name: "USOSPAS-MF Tablet", category: "Tablet", image: usospasMfTablet },
  { name: "UCEF-O Tablet", category: "Tablet", image: ucefOTablet },
  { name: "USOCLAV-LB 625 Tablet", category: "Tablet", image: usoclavLb625Tablet },
  { name: "LA-LA Capsule", category: "Capsule", image: laLaCapsules },
  { name: "LA-LA Drops", category: "Drops", image: laLaDrops },
  { name: "FERTIVA-F Tablet", category: "Tablet", image: fertivaFTablet },
  { name: "FERTIVA-M Tablet", category: "Tablet", image: fertivaMTablet },
  { name: "USOVIT Tablet", category: "Tablet", image: usovitTablet },
];

export const products = raw.map((item, index) => ({
  id: index + 1,
  slug: slugify(item.name),
  name: item.name,
  category: item.category,
  image: item.image ?? null,
  description:
    "A quality-assured pharmaceutical formulation manufactured under strict quality control standards.",
}));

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
