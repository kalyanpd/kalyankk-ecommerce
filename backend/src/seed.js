import { query } from './db.js';
import bcrypt from 'bcryptjs';


async function run() {
const exists = await query('SELECT COUNT(*) FROM products');
if (Number(exists.rows[0].count) > 0) {
console.log('Seed skipped: products already exist');
return;
}


// demo user
const hash = await bcrypt.hash('demo123', 10);
await query(`INSERT INTO users(email, password_hash, name) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING`, [
'demo@shop.com', hash, 'Demo User'
]);


// products
const items = [
['Kalyan KK Hoodie', 'Cozy cotton hoodie', 2999, 'https://picsum.photos/seed/hoodie/600/400'],
['KK Wireless Mouse', 'Ergonomic, silent clicks', 1499, 'https://picsum.photos/seed/mouse/600/400'],
['KK Mechanical Keyboard', 'Blue switches, RGB', 4999, 'https://picsum.photos/seed/kb/600/400'],
['KK Backpack', 'Water-resistant 20L', 2599, 'https://picsum.photos/seed/bag/600/400']
];
for (const [title, description, price_cents, image] of items) {
await query('INSERT INTO products(title,description,price_c
