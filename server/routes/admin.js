import { timingSafeEqual } from "node:crypto";
import { Router } from "express";
import { z } from "zod";
import { getPool, withTransaction } from "../db/pool.js";
import { HttpError, validate } from "../errors.js";
import { toOrder } from "./serialize.js";

const router = Router();

function requireAdmin(req, _res, next) {
  const expected = process.env.ADMIN_API_KEY;
  if (!expected) {
    throw new HttpError(503, "Admin access is not configured on the server.");
  }
  const given = Buffer.from(String(req.get("x-admin-key") ?? ""));
  const want = Buffer.from(expected);
  if (given.length !== want.length || !timingSafeEqual(given, want)) {
    throw new HttpError(401, "Invalid admin key.");
  }
  next();
}

router.use(requireAdmin);

// Lets the admin UI check a key before showing admin pages.
router.get("/session", (_req, res) => {
  res.json({ ok: true });
});

router.get("/orders", async (req, res) => {
  const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 200);
  const { rows } = await getPool().query(
    `SELECT o.*,
            COALESCE(SUM(oi.quantity), 0)::int AS item_count
       FROM orders o
       LEFT JOIN order_items oi ON oi.order_id = o.id
      GROUP BY o.id
      ORDER BY o.created_at DESC
      LIMIT $1`,
    [limit]
  );
  res.json(rows.map((row) => ({ ...toOrder(row), itemCount: row.item_count })));
});

const statusSchema = z.object({
  status: z.enum(["pending", "confirmed", "shipped", "delivered", "cancelled"]),
});

router.patch("/orders/:id", async (req, res) => {
  const id = z.uuid().safeParse(req.params.id);
  if (!id.success) throw new HttpError(404, "Order not found.");
  const { status } = validate(statusSchema, req.body);

  const updated = await withTransaction(async (client) => {
    const { rows: [order] } = await client.query(
      "SELECT id, status FROM orders WHERE id = $1 FOR UPDATE",
      [id.data]
    );
    if (!order) throw new HttpError(404, "Order not found.");
    if (order.status === status) return order;

    if (order.status === "cancelled") {
      throw new HttpError(409, "A cancelled order can't be reopened. Ask the customer to order again.");
    }

    if (status === "cancelled") {
      // Put the cancelled items back into stock.
      await client.query(
        `UPDATE products p
            SET stock = p.stock + oi.quantity, updated_at = now()
           FROM order_items oi
          WHERE oi.order_id = $1 AND oi.product_id = p.id`,
        [id.data]
      );
    }

    const { rows: [row] } = await client.query(
      "UPDATE orders SET status = $1, updated_at = now() WHERE id = $2 RETURNING id, status",
      [status, id.data]
    );
    return row;
  });

  res.json({ id: updated.id, status: updated.status });
});

export default router;
