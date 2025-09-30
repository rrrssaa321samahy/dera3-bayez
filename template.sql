-- PostgreSQL schema suggestions
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  uid TEXT UNIQUE,
  short_id TEXT UNIQUE,
  name TEXT,
  email TEXT,
  salary NUMERIC
);
CREATE TABLE bonuses (
  id SERIAL PRIMARY KEY,
  user_uid TEXT REFERENCES users(uid),
  amount NUMERIC,
  reason TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE TABLE invoices (
  id SERIAL PRIMARY KEY,
  invoice_id TEXT,
  client TEXT,
  total NUMERIC,
  cashier TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);