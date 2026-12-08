export function hasText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function hasItems<T>(value: T[] | null | undefined): value is T[] {
  return Array.isArray(value) && value.length > 0;
}

export function hasRecord(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  return Object.values(value as Record<string, unknown>).some((entry) => {
    if (hasText(entry)) return true;
    if (typeof entry === 'number') return Number.isFinite(entry) && entry > 0;
    if (typeof entry === 'boolean') return entry;
    if (Array.isArray(entry)) return hasItems(entry);
    if (entry && typeof entry === 'object') return hasRecord(entry);
    return false;
  });
}

export function pickText(...values: Array<string | null | undefined>): string | undefined {
  for (const value of values) {
    if (hasText(value)) return value.trim();
  }
  return undefined;
}
