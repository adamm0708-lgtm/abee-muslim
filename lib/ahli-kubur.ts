import { useCallback, useState } from "react";

// Ahli Kubur — nama almarhum yang didoakan pengguna (Adam 2026-12-03).
// Tersimpan di localStorage perangkat saja — TIDAK memakai Supabase dan
// TIDAK pernah dikirim ke server mana pun (Offline • Privat).
// Nama-nama ini tampil di halaman bacaan Tahlil: di tawassul ringkas
// ("hadhrati ruhi …") dan di penutup doa singkat, serta kata ganti
// "hu/ha" pada doa lengkap mengikuti jenis kelamin yang disimpan.
export type AhliKuburGender = "male" | "female";

export type AhliKubur = {
  id: string; // "ak-" + timestamp + random
  name: string;
  gender: AhliKuburGender;
  at: string; // ISO date
};

const KEY = "abee-muslim-ahli-kubur-v1";

/** Batas nama yang disimpan di satu perangkat. */
export const MAX_AHLI_KUBUR = 50;

export function loadAhliKubur(): AhliKubur[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (b): b is AhliKubur =>
        typeof b === "object" &&
        b !== null &&
        typeof (b as AhliKubur).name === "string" &&
        (b as AhliKubur).name.trim().length > 0 &&
        ((b as AhliKubur).gender === "male" || (b as AhliKubur).gender === "female")
    );
  } catch {
    return [];
  }
}

function saveAhliKubur(list: AhliKubur[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // penyimpanan penuh / privat — abaikan
  }
}

export function addAhliKubur(
  list: AhliKubur[],
  name: string,
  gender: AhliKuburGender
): AhliKubur[] {
  const clean = name.trim().replace(/\s+/g, " ");
  if (!clean || list.length >= MAX_AHLI_KUBUR) return list;
  // Duplikat nama (tak peduli besar-kecil huruf) tidak disimpan dua kali.
  if (list.some((b) => b.name.toLowerCase() === clean.toLowerCase())) return list;
  const next: AhliKubur[] = [
    {
      id: `ak-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      name: clean,
      gender,
      at: new Date().toISOString(),
    },
    ...list,
  ];
  saveAhliKubur(next);
  return next;
}

export function removeAhliKubur(list: AhliKubur[], id: string): AhliKubur[] {
  const next = list.filter((b) => b.id !== id);
  saveAhliKubur(next);
  return next;
}

/** Ganti seluruh daftar (dipakai saat impor kode pindahan). */
export function setAhliKuburList(list: AhliKubur[]): AhliKubur[] {
  const clean = list
    .filter(
      (b) =>
        typeof b === "object" &&
        b !== null &&
        typeof (b as AhliKubur).name === "string" &&
        (b as AhliKubur).name.trim().length > 0 &&
        ((b as AhliKubur).gender === "male" || (b as AhliKubur).gender === "female")
    )
    .map((b) => ({
      id:
        typeof (b as AhliKubur).id === "string" && (b as AhliKubur).id
          ? (b as AhliKubur).id
          : `ak-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      name: (b as AhliKubur).name.trim().replace(/\s+/g, " "),
      gender: (b as AhliKubur).gender,
      at:
        typeof (b as AhliKubur).at === "string" && (b as AhliKubur).at
          ? (b as AhliKubur).at
          : new Date().toISOString(),
    }));
  const deduped: AhliKubur[] = [];
  for (const b of clean) {
    if (!deduped.some((d) => d.name.toLowerCase() === b.name.toLowerCase())) {
      deduped.push(b);
    }
  }
  const next = deduped.slice(0, MAX_AHLI_KUBUR);
  saveAhliKubur(next);
  return next;
}

// ---------- Kode pindahan / cadangan ----------
// Format buatan aplikasi ini (bukan kode aplikasi lain): prefix
// "ABEE-ARWAH1:" + base64url dari JSON daftar nama. Pengguna menyalin
// kode ini lalu mengirimnya ke HP baru (mis. lewat WhatsApp) dan
// menempelkannya di sana untuk mengimpor daftarnya.
const TRANSFER_PREFIX = "ABEE-ARWAH1:";

function toBase64Url(s: string): string {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(s: string): string | null {
  try {
    const b64 = s.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

export function encodeAhliKuburTransfer(list: AhliKubur[]): string {
  const payload = list.map((b) => ({ name: b.name, gender: b.gender }));
  return TRANSFER_PREFIX + toBase64Url(JSON.stringify(payload));
}

/** Terima kode pindahan; kembalikan daftar nama (belum disimpan), atau null bila kode tidak sah. */
export function decodeAhliKuburTransfer(code: string): AhliKubur[] | null {
  const clean = code.trim();
  if (!clean.startsWith(TRANSFER_PREFIX)) return null;
  const json = fromBase64Url(clean.slice(TRANSFER_PREFIX.length));
  if (json === null) return null;
  try {
    const parsed = JSON.parse(json) as unknown;
    if (!Array.isArray(parsed) || parsed.length === 0) return null;
    const valid = (parsed as unknown[]).filter(
      (b): b is { name: string; gender: AhliKuburGender } =>
        typeof b === "object" &&
        b !== null &&
        typeof (b as { name?: unknown }).name === "string" &&
        ((b as { gender?: unknown }).gender === "male" ||
          (b as { gender?: unknown }).gender === "female")
    );
    if (valid.length === 0) return null;
    const now = new Date().toISOString();
    const list: AhliKubur[] = [];
    for (const b of valid) {
      const name = b.name.trim().replace(/\s+/g, " ");
      if (!name) continue;
      if (list.some((d) => d.name.toLowerCase() === name.toLowerCase())) continue;
      list.push({
        id: `ak-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
        name,
        gender: b.gender,
        at: now,
      });
    }
    return list.length > 0 ? list.slice(0, MAX_AHLI_KUBUR) : null;
  } catch {
    return null;
  }
}

export function useAhliKubur() {
  const [list, setList] = useState<AhliKubur[]>(() => loadAhliKubur());
  const add = useCallback((name: string, gender: AhliKuburGender) => {
    setList((prev) => addAhliKubur(prev, name, gender));
  }, []);
  const remove = useCallback((id: string) => {
    setList((prev) => removeAhliKubur(prev, id));
  }, []);
  const replaceAll = useCallback((next: AhliKubur[]) => {
    setList(setAhliKuburList(next));
  }, []);
  return { list, addAhliKubur: add, removeAhliKubur: remove, replaceAhliKubur: replaceAll };
}
