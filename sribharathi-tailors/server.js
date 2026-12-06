// Sri Bharathi Tailors - Express server: serves /public and stores enquiries.
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || '';           // set to read enquiries
const FILE = path.join(__dirname, 'data', 'enquiries.json');

app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

const hits = new Map();                                    // tiny per-IP rate limit
function limited(ip) {
  const now = Date.now(), recent = (hits.get(ip) || []).filter(t => now - t < 60_000);
  recent.push(now); hits.set(ip, recent); return recent.length > 5;
}
const read = () => { try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { return []; } };
const clean = (v, n) => String(v || '').replace(/[<>]/g, '').trim().slice(0, n);

app.post('/api/enquiry', (req, res) => {
  const b = req.body || {};
  if (b.website) return res.json({ ok: true });            // honeypot: bots fill this
  if (limited(req.ip)) return res.status(429).json({ error: 'Too many requests. Try again in a minute.' });
  const name = clean(b.name, 80), phone = clean(b.phone, 20);
  if (!name || !/^[0-9+()\-\s]{7,20}$/.test(phone)) return res.status(400).json({ error: 'Name and valid phone number required.' });
  const list = read();
  list.push({ id: Date.now(), at: new Date().toISOString(), name, phone, interest: clean(b.interest, 60), message: clean(b.message, 1000) });
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(list, null, 2));
  res.json({ ok: true });
});

app.get('/api/enquiries', (req, res) => {
  if (!ADMIN_KEY || req.get('x-admin-key') !== ADMIN_KEY) return res.status(401).json({ error: 'Unauthorized' });
  res.json(read().reverse());
});

app.listen(PORT, () => console.log(`Sri Bharathi Tailors running at http://localhost:${PORT}`));
