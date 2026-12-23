import { readFile } from "node:fs/promises";
import { getPool } from "./pool.js";
import { rupeesToPaise } from "../../shared/pricing.js";

const schema = await readFile(new URL("./schema.sql", import.meta.url), "utf8");
const catalog = JSON.parse(
  await readFile(new URL("../../shared/catalog.json", import.meta.url), "utf8")
);

const pool = getPool();

try {
  await pool.query(schema);
  console.log("Schema applied.");

  // Upsert keeps prices and names in sync with the catalog; existing stock is left alone.
  for (const item of catalog) {
    await pool.query(
      `INSERT INTO products (slug, name, category, price_paise)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (slug) DO UPDATE
         SET name = EXCLUDED.name,
             category = EXCLUDED.category,
             price_paise = EXCLUDED.price_paise,
             updated_at = now()`,
      [item.slug, item.name, item.category, rupeesToPaise(item.price)]
    );
  }
  console.log(`Seeded ${catalog.length} products.`);
} finally {
  await pool.end();
}
