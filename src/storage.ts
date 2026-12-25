export const STORAGE_KEY = "oot-s2-gold-skulltula-progress-v1";

export type ProgressMap = Record<string, boolean>;

export type BackupPayload = {
  key: string;
  version: 1;
  found: number[];
  exportedAt: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return normalizeProgress(JSON.parse(raw));
  } catch {
    return {};
  }
}

export function saveProgress(progress: ProgressMap): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function foundIds(progress: ProgressMap): number[] {
  return Object.entries(progress)
    .filter(([, done]) => done)
    .map(([id]) => Number(id))
    .filter((id) => Number.isInteger(id) && id >= 1 && id <= 100)
    .sort((a, b) => a - b);
}

export function countFound(progress: ProgressMap): number {
  return foundIds(progress).length;
}

export function exportBackup(progress: ProgressMap): BackupPayload {
  return {
    key: STORAGE_KEY,
    version: 1,
    found: foundIds(progress),
    exportedAt: new Date().toISOString(),
  };
}

export function normalizeProgress(value: unknown): ProgressMap {
  const next: ProgressMap = {};

  if (Array.isArray(value)) {
    for (const entry of value) {
      const id = Number(entry);
      if (Number.isInteger(id) && id >= 1 && id <= 100) next[String(id)] = true;
    }
    return next;
  }

  if (!isRecord(value)) return next;

  if (Array.isArray(value.found)) {
    return normalizeProgress(value.found);
  }

  const source = isRecord(value.progress) ? value.progress : value;
  for (const [key, done] of Object.entries(source)) {
    const id = Number(key);
    if (!Number.isInteger(id) || id < 1 || id > 100) continue;
    if (done === true || done === 1 || done === "true") next[String(id)] = true;
  }
  return next;
}
