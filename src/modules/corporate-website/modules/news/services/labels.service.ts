const LABELS_STORAGE_KEY = "news_labels";

export function getStoredLabels(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(LABELS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function persistLabels(labels: string[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(LABELS_STORAGE_KEY, JSON.stringify(labels));
}

export function getLabels(initialLabels: readonly string[]): string[] {
  const stored = getStoredLabels();
  const combined = new Set([...initialLabels, ...stored]);
  return Array.from(combined).sort((a, b) => a.localeCompare(b));
}

export function createLabelIfNotExists(
  name: string,
  initialLabels: readonly string[],
): string {
  const trimmed = name.trim();
  if (!trimmed) return "";

  const stored = getStoredLabels();
  const normalized = trimmed;
  if (stored.includes(normalized)) return normalized;

  const combined = new Set([...initialLabels, ...stored]);
  if (combined.has(normalized)) return normalized;

  stored.push(normalized);
  stored.sort((a, b) => a.localeCompare(b));
  persistLabels(stored);
  return normalized;
}

export function isCustomLabel(
  label: string,
  initialLabels: readonly string[],
): boolean {
  const initial = new Set(initialLabels.map((l) => l.toLowerCase()));
  return !initial.has(label.toLowerCase());
}

export function removeLabel(
  name: string,
  initialLabels: readonly string[],
): void {
  if (!isCustomLabel(name, initialLabels)) return;

  const stored = getStoredLabels();
  const filtered = stored.filter(
    (l) => l.toLowerCase() !== name.trim().toLowerCase(),
  );
  if (filtered.length !== stored.length) {
    persistLabels(filtered);
  }
}
