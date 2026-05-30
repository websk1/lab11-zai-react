import { DatabaseSync } from 'node:sqlite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const dbPath = path.join(DATA_DIR, 'contacts.db');
const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    author TEXT NOT NULL,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

const insertStmt = db.prepare(
  'INSERT INTO contacts (author, title, body) VALUES (?, ?, ?)',
);

const selectStmt = db.prepare(
  'SELECT id, author, title, body, created_at FROM contacts ORDER BY id DESC',
);

export function insertContact({ author, title, body }) {
  return insertStmt.run(author, title, body);
}

export function getContacts() {
  return selectStmt.all();
}

export default db;
