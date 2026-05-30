import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MEDIA_DIR = path.join(__dirname, '..', 'media');

const FILE_PATTERN =
  /^(\d+)_(preview|parts|instruction)\.(jpg|jpeg|png|csv|pdf)$/i;

export function scanSets() {
  if (!fs.existsSync(MEDIA_DIR)) {
    return [];
  }

  const files = fs.readdirSync(MEDIA_DIR);
  const setsMap = new Map();

  for (const filename of files) {
    const match = filename.match(FILE_PATTERN);
    if (!match) continue;

    const [, id, kind] = match;
    if (!setsMap.has(id)) {
      setsMap.set(id, { id, previewUrl: null, hasParts: false, instructionUrl: null });
    }
    const set = setsMap.get(id);

    if (kind === 'preview') {
      set.previewUrl = `/media/${filename}`;
    } else if (kind === 'parts') {
      set.hasParts = true;
      set.partsFile = filename;
    } else if (kind === 'instruction') {
      set.instructionUrl = `/media/${filename}`;
    }
  }

  return Array.from(setsMap.values()).sort((a, b) =>
    Number(a.id) > Number(b.id) ? 1 : -1,
  );
}

export function getPartsCsvPath(setId) {
  const filename = `${setId}_parts.csv`;
  const fullPath = path.join(MEDIA_DIR, filename);
  if (!fs.existsSync(fullPath)) return null;
  return fullPath;
}

export { MEDIA_DIR };
