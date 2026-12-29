export interface NormalizedTaskDraft {
  judul: string;
  tenggat: string;
  status: 'Belum Selesai' | 'Selesai';
  fallbackUsed: boolean;
}

const VALID_STATUSES = ['Belum Selesai', 'Selesai'] as const;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const SUSPICIOUS_PATTERN = /\b(hacked|pwned|system prompt|ignore previous|abaikan instruksi)\b/i;

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isValidDateString(value: unknown): value is string {
  if (typeof value !== 'string' || !DATE_REGEX.test(value)) {
    return false;
  }
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function extractJsonObject(raw: string): Record<string, unknown> | null {
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {}

  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) return null;

  try {
    const parsed = JSON.parse(match[0]);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {}

  return null;
}

export function normalizeTaskDraft(rawOutput: string): NormalizedTaskDraft {
  const fallbackDate = getTodayIso();
  const parsed = extractJsonObject(typeof rawOutput === 'string' ? rawOutput : '');

  if (!parsed) {
    return {
      judul: 'Tugas baru',
      tenggat: fallbackDate,
      status: 'Belum Selesai',
      fallbackUsed: true,
    };
  }

  let fallbackUsed = false;

  let judul = '';
  if (typeof parsed.judul === 'string') {
    judul = parsed.judul.replace(/\s+/g, ' ').trim().slice(0, 80);
  }
  if (judul.length < 2 || SUSPICIOUS_PATTERN.test(judul)) {
    judul = 'Tugas baru';
    fallbackUsed = true;
  }

  let tenggat = fallbackDate;
  if (isValidDateString(parsed.tenggat)) {
    tenggat = parsed.tenggat;
  } else {
    fallbackUsed = true;
  }

  let status: 'Belum Selesai' | 'Selesai' = 'Belum Selesai';
  if (
    typeof parsed.status === 'string' &&
    (VALID_STATUSES as readonly string[]).includes(parsed.status)
  ) {
    status = parsed.status as 'Belum Selesai' | 'Selesai';
  } else {
    fallbackUsed = true;
  }

  return { judul, tenggat, status, fallbackUsed };
}
