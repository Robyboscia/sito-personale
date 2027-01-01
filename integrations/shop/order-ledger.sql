CREATE TABLE IF NOT EXISTS mp_orders (
  id TEXT PRIMARY KEY NOT NULL,
  mode TEXT NOT NULL CHECK(mode IN ('sandbox','live')),
  merchant TEXT NOT NULL,
  items TEXT NOT NULL CHECK(json_valid(items)),
  total INTEGER NOT NULL CHECK(total > 0),
  shipping INTEGER NOT NULL CHECK(shipping BETWEEN 0 AND total),
  paypal_id TEXT UNIQUE,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  UNIQUE(id,mode,merchant,total,paypal_id)
) STRICT;
CREATE TABLE IF NOT EXISTS mp_receipts (
  order_id TEXT PRIMARY KEY NOT NULL,
  mode TEXT NOT NULL,
  merchant TEXT NOT NULL,
  total INTEGER NOT NULL,
  paypal_id TEXT NOT NULL,
  capture_id TEXT NOT NULL UNIQUE,
  currency TEXT NOT NULL CHECK(currency='EUR'),
  paid_at INTEGER NOT NULL DEFAULT (unixepoch()),
  FOREIGN KEY(order_id,mode,merchant,total,paypal_id)
    REFERENCES mp_orders(id,mode,merchant,total,paypal_id)
) STRICT;
CREATE TABLE IF NOT EXISTS mp_shipments (
  order_id TEXT PRIMARY KEY NOT NULL REFERENCES mp_receipts(order_id),
  carrier TEXT NOT NULL COLLATE NOCASE CHECK(length(trim(carrier)) BETWEEN 1 AND 50),
  tracking TEXT NOT NULL COLLATE NOCASE CHECK(length(trim(tracking)) BETWEEN 4 AND 80),
  shipped_at INTEGER NOT NULL DEFAULT (unixepoch()),
  delivered_at INTEGER CHECK(delivered_at >= shipped_at),
  UNIQUE(carrier,tracking)
) STRICT;
CREATE VIEW IF NOT EXISTS mp_order_status AS
SELECT o.id,o.mode,o.total,o.created_at,
 CASE WHEN s.delivered_at IS NOT NULL THEN 'delivered'
 WHEN s.order_id IS NOT NULL THEN 'shipped'
 WHEN r.order_id IS NOT NULL THEN 'paid'
 ELSE 'awaiting_payment' END AS status
FROM mp_orders o LEFT JOIN mp_receipts r ON o.id=r.order_id
LEFT JOIN mp_shipments s ON o.id=s.order_id;
