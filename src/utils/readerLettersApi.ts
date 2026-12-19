export const READER_LETTERS_STORAGE_KEY = 'truongbon-reader-letters-v1';

const SUPABASE_URL =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ||
  'https://essyszkxzckjwhwuglfz.supabase.co';

const SUPABASE_PUBLISHABLE_KEY =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined)?.trim() ||
  'sb_publishable_TPnRvKf5CesLSxoHSx8ulg_1aR_eYUZ';

const LETTERS_ENDPOINT = `${SUPABASE_URL.replace(/\/+$/, '')}/rest/v1/truongbon_letters`;

export interface ReaderLetter {
  id: string;
  author: string;
  message: string;
  createdAt: string;
  synced?: boolean;
}

interface SupabaseLetterRow {
  id: string;
  author: string;
  message: string;
  created_at: string;
}

export function formatLetterDate(isoOrFormatted: string): string {
  const parsed = new Date(isoOrFormatted);
  if (Number.isNaN(parsed.getTime())) return isoOrFormatted;
  return parsed.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function mapRow(row: SupabaseLetterRow): ReaderLetter {
  return {
    id: row.id,
    author: row.author || 'Một bạn đọc',
    message: row.message,
    createdAt: formatLetterDate(row.created_at),
    synced: true,
  };
}

export function loadLocalReaderLetters(): ReaderLetter[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(READER_LETTERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ReaderLetter =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.author === 'string' &&
        typeof item.message === 'string' &&
        typeof item.createdAt === 'string',
    );
  } catch {
    return [];
  }
}

export function saveLocalReaderLetters(letters: ReaderLetter[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(READER_LETTERS_STORAGE_KEY, JSON.stringify(letters));
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage hoặc đầy bộ nhớ
  }
}

export function mergeReaderLetters(
  remote: ReaderLetter[],
  local: ReaderLetter[],
): ReaderLetter[] {
  const remoteIds = new Set(remote.map((item) => item.id));
  const localOnly = local.filter((item) => !item.synced && !remoteIds.has(item.id));
  const syncedRemote = remote.map((item) => ({ ...item, synced: true }));

  const seen = new Set<string>();
  const merged: ReaderLetter[] = [];
  for (const item of [...localOnly, ...syncedRemote]) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    merged.push(item);
  }
  return merged;
}

export async function fetchRemoteReaderLetters(): Promise<ReaderLetter[] | null> {
  try {
    const res = await fetch(
      `${LETTERS_ENDPOINT}?select=id,author,message,created_at&order=created_at.desc&limit=100`,
      {
        method: 'GET',
        cache: 'no-store',
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Accept: 'application/json',
        },
      },
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as unknown;
    if (!Array.isArray(rows)) return null;
    return rows
      .filter(
        (row): row is SupabaseLetterRow =>
          Boolean(row) &&
          typeof (row as SupabaseLetterRow).id === 'string' &&
          typeof (row as SupabaseLetterRow).author === 'string' &&
          typeof (row as SupabaseLetterRow).message === 'string' &&
          typeof (row as SupabaseLetterRow).created_at === 'string',
      )
      .map(mapRow);
  } catch {
    return null;
  }
}

export async function submitReaderLetter(input: {
  author: string;
  message: string;
}): Promise<{ status: 'synced'; letter: ReaderLetter } | { status: 'local-only' }> {
  const cleanAuthor = (input.author.trim().slice(0, 60) || 'Một bạn đọc');
  const cleanMessage = input.message.trim().slice(0, 320);

  try {
    const res = await fetch(LETTERS_ENDPOINT, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify({
        author: cleanAuthor,
        message: cleanMessage,
      }),
    });
    if (!res.ok) return { status: 'local-only' };
    const data = (await res.json()) as unknown;
    if (Array.isArray(data) && data[0]) {
      return { status: 'synced', letter: mapRow(data[0] as SupabaseLetterRow) };
    }
    return { status: 'local-only' };
  } catch {
    return { status: 'local-only' };
  }
}
