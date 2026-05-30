const PREFIX = 'brick-set-';

export function storageKey(setId) {
  return `${PREFIX}${setId}`;
}

export function savePartsSet(setId, parts) {
  localStorage.setItem(storageKey(setId), JSON.stringify(parts));
}

export function loadPartsSet(setId) {
  const raw = localStorage.getItem(storageKey(setId));
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearPartsSet(setId) {
  localStorage.removeItem(storageKey(setId));
}
