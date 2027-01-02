CREATE TABLE IF NOT EXISTS mp_fulfillment (
 order_id TEXT PRIMARY KEY NOT NULL REFERENCES mp_orders(id),
 recipient TEXT NOT NULL, address TEXT NOT NULL, email TEXT NOT NULL,
 created_at INTEGER NOT NULL DEFAULT (unixepoch())
) STRICT;
CREATE TABLE IF NOT EXISTS mp_notifications (
 order_id TEXT NOT NULL REFERENCES mp_fulfillment(order_id),
 kind TEXT NOT NULL CHECK(kind IN ('paid','shipped','delivered')),
 state TEXT NOT NULL CHECK(state IN ('sending','accepted','review')),
 message_id TEXT, created_at INTEGER NOT NULL DEFAULT (unixepoch()),
 PRIMARY KEY(order_id,kind)
) STRICT;
