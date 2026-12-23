import { Router } from "express";
import { z } from "zod";
import { getPool, withTransaction } from "../db/pool.js";
import { HttpError, validate } from "../errors.js";
import { calcShippingPaise, MAX_QUANTITY_PER_ITEM } from "../../shared/pricing.js";
import { toOrder } from "./serialize.js";

const router = Router();

const orderSchema = z.object({
  customer: z.object({
    name: z.string().trim().min(2, "Enter your full name.").max(100),
    email: z.email("Enter a valid email address.").max(200),
    phone: z
      .string()
      .trim()
      .regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
    addressLine: z.string().trim().min(5, "Enter your full address.").max(300),
    city: z.string().trim().min(2, "Enter your city.").max(80),
    state: z.string().trim().min(2, "Enter your state.").max(80),
    pincode: z.string().trim().regex(/^\d{6}$/, "Enter a valid 6-digit pincode."),
    notes: z.string().trim().max(500).optional().default(""),
  }),
  items: z
    .array(
      z.object({
        slug: z.string().min(1).max(100),
        quantity: z.number().int().min(1).max(MAX_QUANTITY_PER_ITEM),
      })
    )
    .min(1, "Your cart is empty.")
    .max(50),
});

router.post("/", async (req, res) => {
  const { customer, items } = validate(orderSchema, req.body);

  // The same product can appear twice if the client sent duplicates; merge them.
  const quantities = new Map();
  for (const { slug, quantity } of items) {
    quantities.set(slug, (quantities.get(slug) ?? 0) + quantity);
  }
  const slugs = [...quantities.keys()];

  const order = await withTransaction(async (client) => {
    const { rows: products } = await client.query(
      `SELECT id, slug, name, price_paise, stock
         FROM products
        WHERE slug = ANY($1) AND is_active
        ORDER BY id
        FOR UPDATE`,
      [slugs]
    );

    const bySlug = new Map(products.map((p) => [p.slug, p]));
    const missing = slugs.filter((s) => !bySlug.has(s));
    if (missing.length > 0) {
      throw new HttpError(400, "Some items in your cart are no longer available.", { missing });
    }

    const outOfStock = slugs
      .map((s) => bySlug.get(s))
      .filter((p) => p.stock < quantities.get(p.slug))
      .map((p) => ({ slug: p.slug, name: p.name, available: p.stock }));
    if (outOfStock.length > 0) {
      throw new HttpError(409, "Some items don't have enough stock.", { outOfStock });
    }

    const lines = slugs.map((s) => {
      const p = bySlug.get(s);
      const quantity = quantities.get(s);
      return { product: p, quantity, lineTotal: p.price_paise * quantity };
    });
    const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
    const shipping = calcShippingPaise(subtotal);

    const { rows: [created] } = await client.query(
      `INSERT INTO orders
         (customer_name, email, phone, address_line, city, state, pincode, notes,
          subtotal_paise, shipping_paise, total_paise)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING id, order_number, total_paise`,
      [
        customer.name, customer.email, customer.phone, customer.addressLine,
        customer.city, customer.state, customer.pincode, customer.notes || null,
        subtotal, shipping, subtotal + shipping,
      ]
    );

    for (const { product, quantity, lineTotal } of lines) {
      await client.query(
        `INSERT INTO order_items
           (order_id, product_id, product_name, unit_price_paise, quantity, line_total_paise)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [created.id, product.id, product.name, product.price_paise, quantity, lineTotal]
      );
      await client.query(
        "UPDATE products SET stock = stock - $1, updated_at = now() WHERE id = $2",
        [quantity, product.id]
      );
    }

    return created;
  });

  res.status(201).json({
    id: order.id,
    orderNumber: order.order_number,
    totalPaise: order.total_paise,
  });
});

router.get("/:id", async (req, res) => {
  const id = z.uuid().safeParse(req.params.id);
  if (!id.success) throw new HttpError(404, "Order not found.");

  const pool = getPool();
  const { rows: [order] } = await pool.query("SELECT * FROM orders WHERE id = $1", [id.data]);
  if (!order) throw new HttpError(404, "Order not found.");

  const { rows: items } = await pool.query(
    `SELECT oi.product_name, oi.unit_price_paise, oi.quantity, oi.line_total_paise, p.slug
       FROM order_items oi
       JOIN products p ON p.id = oi.product_id
      WHERE oi.order_id = $1
      ORDER BY oi.id`,
    [id.data]
  );

  res.json(toOrder(order, items));
});

export default router;
