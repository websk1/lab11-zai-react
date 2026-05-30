# Brick Lister — ZAI Lab 11 (React + Vite)

Aplikacja do listowania części LEGO dla zestawów: kafelki zestawów, tabela części z przeliczaniem kosztów, eksport CSV/PDF, WebStorage oraz formularz kontaktowy (SQLite).

## Wymagania

- Node.js 22.5+ (wbudowany moduł `node:sqlite` dla formularza kontaktowego)

## Uruchomienie

```bash
npm install
npm run dev
```

- Frontend: http://localhost:5173  
- API: http://localhost:3001  

Oba procesy startują jednocześnie.

## Struktura

- `media/` — pliki zestawów (`{id}_preview.jpg`, `{id}_parts.csv`, `{id}_instruction.pdf`)
- `server/` — Express, skan katalogu, SQLite
- `src/` — React, routing, komponenty z instrukcji (Menu, Layout, RegularList, ListItem, SplitScreen, …)

## Trasy

| Ścieżka | Opis |
|---------|------|
| `/` | Intro |
| `/sets` | Kafelki zestawów |
| `/parts` | Wybór zestawu z CSV |
| `/parts/:setId` | Lista części |
| `/help` | FAQ + formularz |

## API (dev)

- `GET /api/sets` — lista zestawów
- `GET /api/sets/:id/parts` — części z CSV
- `GET /api/faq` — pytania pomocy
- `POST /api/contact` — zapis formularza
- `GET /api/contact` — podgląd wiadomości (testy)
- `GET /media/*` — pliki statyczne

## Build produkcyjny

```bash
npm run build
npm run start
```

Jeden proces serwuje API, `media/` oraz frontend z `dist/`.

## Docker

```bash
docker build -t brick-lister .
docker run -p 3000:3000 brick-lister
```

Aplikacja: http://localhost:3000

Opcjonalnie trwały wolumen na bazę kontaktów:

```bash
docker run -p 3000:3000 -v brick-data:/app/server/data brick-lister
```

