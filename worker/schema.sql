-- Anonymous, opt-in learning signals: one row per day, idea and kind. No user ids, no IP addresses.
CREATE TABLE IF NOT EXISTS signals (
  day  TEXT NOT NULL,
  node TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('understood', 'stuck', 'asked')),
  n    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, node, kind)
);

-- Accounts (worker/src/accounts.mjs creates these itself on first use). No email is stored.
CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, provider TEXT NOT NULL, sub TEXT NOT NULL, name TEXT, created TEXT NOT NULL, UNIQUE (provider, sub));
CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions (user);
CREATE TABLE IF NOT EXISTS progress (user TEXT PRIMARY KEY, state TEXT NOT NULL, updated INTEGER NOT NULL);

-- Questions glassbox could not answer, sent only when a reader taps Send. Scrubbed words, the day, the nearest idea. No ids, no IP addresses.
CREATE TABLE IF NOT EXISTS gaps (day TEXT NOT NULL, q TEXT NOT NULL, near TEXT NOT NULL DEFAULT '', n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, q));
