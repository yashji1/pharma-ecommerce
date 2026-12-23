import express from "express";
import ordersRouter from "./routes/orders.js";
import adminRouter from "./routes/admin.js";
import { getPool } from "./db/pool.js";
import { errorHandler, notFound } from "./errors.js";

const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", async (_req, res) => {
  await getPool().query("SELECT 1");
  res.json({ ok: true });
});

app.use("/api/orders", ordersRouter);
app.use("/api/admin", adminRouter);
app.use("/api", notFound);
app.use(errorHandler);

export default app;
