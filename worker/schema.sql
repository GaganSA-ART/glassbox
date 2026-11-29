-- Anonymous, opt-in learning signals: one row per day, idea and kind. No user ids, no IP addresses.
CREATE TABLE IF NOT EXISTS signals (
  day  TEXT NOT NULL,
  node TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('understood', 'stuck', 'asked')),
  n    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, node, kind)
);
