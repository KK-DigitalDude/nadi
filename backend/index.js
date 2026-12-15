require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');

const Enquiry = require('./models/Enquiry');
const Testimonial = require('./models/Testimonial');
const seed = require('./seed');

const app = express();
app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }));
app.use(express.json({ limit: '20kb' }));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20, standardHeaders: true, legacyHeaders: false });

const dbReady = () => mongoose.connection.readyState === 1;

app.get('/api/health', (_req, res) => res.json({ ok: true, db: dbReady() }));

app.get('/api/testimonials', async (_req, res) => {
  try {
    if (!dbReady()) return res.json([]);
    const docs = await Testimonial.find().sort({ order: 1 }).lean();
    // Accept both our schema (text/place) and the legacy one already in the DB (quote/location).
    res.json(
      docs
        .map((d) => ({ _id: d._id, name: d.name, place: d.place || d.location || '', text: d.text || d.quote || '' }))
        .filter((d) => d.name && d.text)
    );
  } catch {
    res.json([]);
  }
});

const clean = (v, max) => String(v ?? '').replace(/[<>]/g, '').trim().slice(0, max);

app.post('/api/enquiries', limiter, async (req, res) => {
  const b = req.body || {};
  const data = {
    name: clean(b.name, 80),
    phone: clean(b.phone, 25),
    email: clean(b.email, 120),
    service: clean(b.service, 60),
    country: clean(b.country, 60),
    message: clean(b.message, 1000),
  };
  if (data.name.length < 2) return res.status(400).json({ error: 'Please enter your name.' });
  if (!/^[+\d][\d\s\-()]{6,22}$/.test(data.phone)) return res.status(400).json({ error: 'Please enter a valid phone number.' });
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return res.status(400).json({ error: 'Please enter a valid email.' });
  if (data.message.length < 3) return res.status(400).json({ error: 'Please write a short message.' });
  try {
    if (!dbReady()) throw new Error('db');
    const doc = await Enquiry.create(data);
    res.status(201).json({ ok: true, id: doc._id });
  } catch {
    res.status(503).json({ error: 'Could not save right now.' });
  }
});

const dist = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^\/(?!api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API on http://localhost:${port}`));

mongoose
  .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
  .then(async () => {
    console.log('MongoDB connected');
    await seed();
  })
  .catch((e) => console.error('MongoDB connection failed:', e.message));
