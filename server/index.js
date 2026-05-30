import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { fileURLToPath } from 'url';
import { scanSets, getPartsCsvPath, MEDIA_DIR } from './setsScanner.js';
import { insertContact, getContacts } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const FAQ_PATH = path.join(ROOT, 'public', 'faq.json');

const DEFAULT_UNIT_PRICE = 0.12;
const PORT = Number(process.env.PORT) || 3001;
const DIST_DIR = path.join(ROOT, 'dist');

const app = express();
if (process.env.NODE_ENV !== 'production') {
  app.use(cors());
}
app.use(express.json());
app.use('/media', express.static(MEDIA_DIR));

app.get('/api/sets', (_req, res) => {
  res.json(scanSets());
});

app.get('/api/sets/:id/parts', (req, res) => {
  const csvPath = getPartsCsvPath(req.params.id);
  if (!csvPath) {
    return res.status(404).json({ error: 'Brak pliku CSV dla tego zestawu.' });
  }

  const content = fs.readFileSync(csvPath, 'utf-8');
  const records = parse(content, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });

  const parts = records.map((row) => ({
    name: row.name,
    elementId: String(row.elementId),
    quantity: Number(row.quantity) || 0,
    image: row.image,
    unitPrice: DEFAULT_UNIT_PRICE,
  }));

  res.json({ setId: req.params.id, parts });
});

app.get('/api/faq', (_req, res) => {
  if (!fs.existsSync(FAQ_PATH)) {
    return res.json([]);
  }
  const data = JSON.parse(fs.readFileSync(FAQ_PATH, 'utf-8'));
  res.json(data);
});

app.post('/api/contact', (req, res) => {
  const { author, title, body } = req.body ?? {};
  if (!author?.trim() || !title?.trim() || !body?.trim()) {
    return res.status(400).json({ error: 'Wypełnij wszystkie pola formularza.' });
  }
  try {
    const result = insertContact({
      author: author.trim(),
      title: title.trim(),
      body: body.trim(),
    });
    res.status(201).json({ ok: true, id: result.lastInsertRowid });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Nie udało się zapisać wiadomości.' });
  }
});

app.get('/api/contact', (_req, res) => {
  res.json(getContacts());
});

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/media')) {
      return next();
    }
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Brick Lister: http://localhost:${PORT}`);
});
