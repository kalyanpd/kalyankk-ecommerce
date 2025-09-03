import { Router } from 'express';
import { query } from '../db.js';
import { requireAuth } from '../middleware/auth.js';
const r = Router();


// Create order from cart-like payload
r.post('/', requireAuth, async (req, res) => {
const { items } = req.body; // [{productId, qty}]
if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'Empty order' });


// calc total
const ids = items.map(i => i.productId);
const { rows: prods } = await query(`SELECT id, price_cents FROM products WHERE id = ANY($1)`, [ids]);
const priceMap = new Map(prods.map(p => [p.id, p.price_cents]));
let total = 0;
for (const i of items) {
if (!priceMap.has(i.productId)) return res.status(400).json({ message: `Invalid product ${i.productId}` });
total += priceMap.get(i.productId) * i.qty;
}


const { rows: orderRows } = await query(
'INSERT INTO orders(user_id,total_cents,status) VALUES ($1,$2,$3) RETURNING id',
[req.user.id, total, 'PENDING']
);
const orderId = orderRows[0].id;
for (const i of items) {
await query('INSERT INTO order_items(order_id,product_id,qty) VALUES ($1,$2,$3)', [orderId, i.productId, i.qty]);
}
res.json({ id: orderId, total_cents: total, status: 'PENDING' });
});


r.get('/', requireAuth, async (req, res) => {
const { rows } = await query('SELECT * FROM orders WHERE user_id=$1 ORDER BY id DESC', [req.user.id]);
res.json(rows);
});


export default r;
