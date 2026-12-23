CREATE TABLE IF NOT EXISTS products (
  id           SERIAL PRIMARY KEY,
  slug         TEXT UNIQUE NOT NULL,
  name         TEXT NOT NULL,
  category     TEXT NOT NULL,
  price_paise  INTEGER NOT NULL CHECK (price_paise >= 0),
  stock        INTEGER NOT NULL DEFAULT 100 CHECK (stock >= 0),
  is_active    BOOLEAN NOT NULL DEFAULT TRUE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE SEQUENCE IF NOT EXISTS order_number_seq START 1001;

CREATE TABLE IF NOT EXISTS orders (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number    TEXT UNIQUE NOT NULL
                  DEFAULT ('USK-' || lpad(nextval('order_number_seq')::text, 6, '0')),
  customer_name   TEXT NOT NULL,
  email           TEXT NOT NULL,
  phone           TEXT NOT NULL,
  address_line    TEXT NOT NULL,
  city            TEXT NOT NULL,
  state           TEXT NOT NULL,
  pincode         TEXT NOT NULL,
  notes           TEXT,
  payment_method  TEXT NOT NULL DEFAULT 'COD',
  status          TEXT NOT NULL DEFAULT 'pending'
                  CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  subtotal_paise  INTEGER NOT NULL CHECK (subtotal_paise >= 0),
  shipping_paise  INTEGER NOT NULL CHECK (shipping_paise >= 0),
  total_paise     INTEGER NOT NULL CHECK (total_paise >= 0),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS orders_created_at_idx ON orders (created_at DESC);

CREATE TABLE IF NOT EXISTS order_items (
  id                SERIAL PRIMARY KEY,
  order_id          UUID NOT NULL REFERENCES orders (id) ON DELETE CASCADE,
  product_id        INTEGER NOT NULL REFERENCES products (id),
  product_name      TEXT NOT NULL,
  unit_price_paise  INTEGER NOT NULL CHECK (unit_price_paise >= 0),
  quantity          INTEGER NOT NULL CHECK (quantity > 0),
  line_total_paise  INTEGER NOT NULL CHECK (line_total_paise >= 0)
);

CREATE INDEX IF NOT EXISTS order_items_order_id_idx ON order_items (order_id);
