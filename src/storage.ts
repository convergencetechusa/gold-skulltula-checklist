export const STORAGE_KEY = "oot-s2-gold-skulltula-progress-v1";
export const WALKTHROUGH_KEY = "oot-s2-walkthrough-progress-v1";
export const SIDEQUEST_KEY = "oot-s2-sidequests-progress-v1";

export type ProgressMap = Record<string, boolean>;

export type BackupPayload = {
  key: string;
  version: 1;
  found: number[];
  exportedAt: string;
};

export type UnifiedBackup = {
  version: 2;
  exportedAt: string;
  key: string;
  found: number[];
  stores: {
    [STORAGE_KEY]: ProgressMap;
    [WALKTHROUGH_KEY]: ProgressMap;
    [SIDEQUEST_KEY]: ProgressMap;
  };
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readJson(key: string): unknown {
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  return JSON.parse(raw);
}

export function loadProgress(): ProgressMap {
  try {
    const parsed = readJson(STORAGE_KEY);
    if (parsed == null) return {};
    return normalizeProgress(parsed);
  } catch {
    return {};
  }
}

export function saveProgress(progress: ProgressMap): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function loadFlagProgress(key: string): ProgressMap {
  try {
    const parsed = readJson(key);
    if (parsed == null) return {};
    return normalizeFlags(parsed);
  } catch {
    return {};
  }
}

export function saveFlagProgress(key: string, progress: ProgressMap): void {
  localStorage.setItem(key, JSON.stringify(progress));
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

export function countFlags(progress: ProgressMap): number {
  return Object.values(progress).filter(Boolean).length;
}

export function exportBackup(progress: ProgressMap): BackupPayload {
  return {
    key: STORAGE_KEY,
    version: 1,
    found: foundIds(progress),
    exportedAt: new Date().toISOString(),
  };
}

export function exportUnifiedBackup(
  skulltulas: ProgressMap,
  walkthrough: ProgressMap,
  sidequests: ProgressMap,
): UnifiedBackup {
  return {
    version: 2,
    exportedAt: new Date().toISOString(),
    key: STORAGE_KEY,
    found: foundIds(skulltulas),
    stores: {
      [STORAGE_KEY]: skulltulas,
      [WALKTHROUGH_KEY]: walkthrough,
      [SIDEQUEST_KEY]: sidequests,
    },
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

export function normalizeFlags(value: unknown): ProgressMap {
  const next: ProgressMap = {};
  if (Array.isArray(value)) {
    for (const entry of value) {
      if (typeof entry === "string" && entry) next[entry] = true;
    }
    return next;
  }
  if (!isRecord(value)) return next;
  if (Array.isArray(value.done)) return normalizeFlags(value.done);
  const source = isRecord(value.progress) ? value.progress : value;
  for (const [key, done] of Object.entries(source)) {
    if (done === true || done === 1 || done === "true") next[key] = true;
  }
  return next;
}

export type ImportedProgress = {
  skulltulas?: ProgressMap;
  walkthrough?: ProgressMap;
  sidequests?: ProgressMap;
};

export function importAnyBackup(value: unknown): ImportedProgress {
  if (!isRecord(value)) {
    return { skulltulas: normalizeProgress(value) };
  }

  if (isRecord(value.stores)) {
    const stores = value.stores;
    return {
      skulltulas: stores[STORAGE_KEY] != null ? normalizeProgress(stores[STORAGE_KEY]) : undefined,
      walkthrough: stores[WALKTHROUGH_KEY] != null ? normalizeFlags(stores[WALKTHROUGH_KEY]) : undefined,
      sidequests: stores[SIDEQUEST_KEY] != null ? normalizeFlags(stores[SIDEQUEST_KEY]) : undefined,
    };
  }

  return { skulltulas: normalizeProgress(value) };
}
