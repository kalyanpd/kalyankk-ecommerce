import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { query } from '../db.js';
import { sign } from '../auth.js';


const r = Router();


r.post('/register', async (req, res) => {
const { email, password, name } = req.body;
if (!email || !password || !name) return res.status(400).json({ message: 'Missing fields' });
const hash = await bcrypt.hash(password, 10);
try {
const { rows } = await query(
'INSERT INTO users(email, password_hash, name) VALUES ($1,$2,$3) RETURNING id,email,name',
[email, hash, name]
);
const user = rows[0];
const token = sign({ id: user.id, email: user.email });
res.json({ token, user });
} catch (e) {
if (e.code === '23505') return res.status(409).json({ message: 'Email exists' });
console.error(e);
res.status(500).json({ message: 'Server error' });
}
});


r.post('/login', async (req, res) => {
const { email, password } = req.body;
const { rows } = await query('SELECT * FROM users WHERE email=$1', [email]);
const user = rows[0];
if (!user) return res.status(401).json({ message: 'Invalid creds' });
const ok = await bcrypt.compare(password, user.password_hash);
if (!ok) return res.status(401).json({ message: 'Invalid creds' });
const token = sign({ id: user.id, email: user.email });
res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
});


export default r;
