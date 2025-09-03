import { Router } from 'express';
import { query } from '../db.js';
const r = Router();


r.get('/', async (_req, res) => {
const { rows } = await query('SELECT * FROM products ORDER BY id DESC');
res.json(rows);
});


r.get('/:id', async (req, res) => {
const { rows } = await query('SELECT * FROM products WHERE id=$1', [req.params.id]);
if (!rows[0]) return res.status(404).json({ message: 'Not found' });
res.json(rows[0]);
});


export default r;
