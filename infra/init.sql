-- create tables on DB init
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
email TEXT UNIQUE NOT NULL,
password_hash TEXT NOT NULL,
name TEXT NOT NULL,
created_at TIMESTAMP DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS products (
id SERIAL PRIMARY KEY,
title TEXT NOT NULL,
description TEXT NOT NULL,
price_cents INT NOT NULL,
image TEXT,
created_at TIMESTAMP DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS orders (
id SERIAL PRIMARY KEY,
user_id INT REFERENCES users(id),
total_cents INT NOT NULL,
status TEXT DEFAULT 'PENDING',
created_at TIMESTAMP DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS order_items (
id SERIAL PRIMARY KEY,
order_id INT REFERENCES orders(id),
product_id INT REFERENCES products(id),
qty INT NOT NULL
);
