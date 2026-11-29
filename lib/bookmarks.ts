import { useCallback, useState } from "react";

// Penanda ayat (bookmark) — tersimpan di localStorage perangkat saja,
// seperti lastRead. TIDAK memakai Supabase (tidak ada tabel untuk ini).
export type AyahBookmark = {
  surahNo: number;
  surahName: string;
  ayah: number;
  at: string; // ISO date
};

const KEY = "abee-muslim-bookmarks-v1";

export function loadBookmarks(): AyahBookmark[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (b): b is AyahBookmark =>
        typeof b === "object" &&
        b !== null &&
        typeof (b as AyahBookmark).surahNo === "number" &&
        typeof (b as AyahBookmark).ayah === "number" &&
        typeof (b as AyahBookmark).surahName === "string"
    );
  } catch {
    return [];
  }
}

function saveBookmarks(list: AyahBookmark[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // penyimpanan penuh / privat — abaikan
  }
}

export function isBookmarked(
  list: AyahBookmark[],
  surahNo: number,
  ayah: number
): boolean {
  return list.some((b) => b.surahNo === surahNo && b.ayah === ayah);
}

/** Tambah penanda (paling baru di atas); kalau sudah ada, tidak duplikat. */
export function addBookmark(
  list: AyahBookmark[],
  b: Omit<AyahBookmark, "at">
): AyahBookmark[] {
  if (isBookmarked(list, b.surahNo, b.ayah)) return list;
  const next = [{ ...b, at: new Date().toISOString() }, ...list];
  saveBookmarks(next);
  return next;
}

export function removeBookmark(
  list: AyahBookmark[],
  surahNo: number,
  ayah: number
): AyahBookmark[] {
  const next = list.filter((b) => !(b.surahNo === surahNo && b.ayah === ayah));
  saveBookmarks(next);
  return next;
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<AyahBookmark[]>(() => loadBookmarks());
  const add = useCallback((b: Omit<AyahBookmark, "at">) => {
    setBookmarks((prev) => addBookmark(prev, b));
  }, []);
  const remove = useCallback((surahNo: number, ayah: number) => {
    setBookmarks((prev) => removeBookmark(prev, surahNo, ayah));
  }, []);
  const has = useCallback(
    (surahNo: number, ayah: number) => isBookmarked(bookmarks, surahNo, ayah),
    [bookmarks]
  );
  return { bookmarks, addBookmark: add, removeBookmark: remove, isBookmarked: has };
}
