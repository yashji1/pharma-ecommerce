import { slugify } from "../utils/slugify";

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
  { name: "UTIFER-SR Tablet", category: "Tablet" },
  { name: "KOFFCET-D Cough Syrup", category: "Syrup" },
  { name: "KOFFCET-A Syrup", category: "Syrup" },
  { name: "REBWIBE 20mg Tablet", category: "Tablet" },
  { name: "USOKAST-L Tablet", category: "Tablet" },
  { name: "USOKAST-L Kid Tablet", category: "Tablet" },
  { name: "URSOWIBE 300 Tablet", category: "Tablet" },
  { name: "RABWIBE-O Tablet", category: "Tablet" },
  { name: "RABWIBE-L Capsule", category: "Capsule" },
  { name: "USOGEL-A Suspension", category: "Suspension" },
  { name: "MESAWIBE Sachet", category: "Sachet" },
  { name: "RASICA-OZ Suspension", category: "Suspension" },
  { name: "RASICA-OZ Tablet", category: "Tablet" },
  { name: "RASICA-OZ Dry Syrup", category: "Syrup" },
  { name: "L-NINE Tablet", category: "Tablet" },
  { name: "MEFINA PLUS Suspension", category: "Suspension" },
  { name: "USOSPAS-MF Tablet", category: "Tablet" },
  { name: "UCEF-O Tablet", category: "Tablet" },
  { name: "USOCLAV-LB 625 Tablet", category: "Tablet" },
  { name: "LA-LA Capsule", category: "Capsule" },
  { name: "LA-LA Drops", category: "Drops" },
  { name: "FERTIVA-F Tablet", category: "Tablet" },
  { name: "FERTIVA-M Tablet", category: "Tablet" },
  { name: "USOVIT Tablet", category: "Tablet" },
];

export const products = raw.map((item, index) => ({
  id: index + 1,
  slug: slugify(item.name),
  name: item.name,
  category: item.category,
  description:
    "A quality-assured pharmaceutical formulation manufactured under strict quality control standards.",
}));

export const featuredProducts = products.slice(0, 8);

export const productCategories = [
  { name: "Tablets", slug: "tablet", description: "Dependable tablet formulations across therapeutic areas." },
  { name: "Capsules", slug: "capsule", description: "Precisely dosed capsules for consistent therapeutic action." },
  { name: "Syrups", slug: "syrup", description: "Palatable liquid formulations for fast relief." },
  { name: "Suspensions", slug: "suspension", description: "Stable oral suspensions for all age groups." },
];
