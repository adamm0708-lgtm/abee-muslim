"use client";
import { useState } from "react";
import { MODUL, MATERI, analisisLokal } from "@/lib/arabiyah";
export default function Arabiyah() {
  const [modul, setModul] = useState(MODUL[4]);
  const [teks, setTeks] = useState("");
  const [hasil, setHasil] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  function kirim() { setErr(""); setHasil(analisisLokal(modul.id, teks)); }
  return (
    <main className="mx-auto w-full max-w-md px-4 py-5">
      <h1 className="text-2xl font-bold">Arabiyah ABEE</h1>
      <p className="mt-1 text-sm text-neutral-500">Guru bahasa Arab, kamus, nahwu, sharaf, i'rab, balaghah, koreksi, terjemahan.</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {MODUL.map((m) => (
          <button key={m.id} onClick={() => { setModul(m); setTeks(""); setHasil(""); setErr(""); }}
            className={`rounded-2xl border p-3 text-left ${modul.id === m.id ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950" : "border-neutral-200 dark:border-neutral-800"}`}>
            <span className="block text-lg" dir="rtl">{m.arab}</span>
            <span className="block text-sm font-bold">{m.label}</span>
            <span className="block text-xs text-neutral-500">{m.desc}</span>
          </button>
        ))}
      </div>
      <label className="mt-5 block text-sm font-bold">{modul.label}</label>
      <textarea value={teks} onChange={(e) => setTeks(e.target.value)} rows={4}
        placeholder={`Contoh: ${modul.contoh}`}
        className="mt-2 w-full rounded-2xl border border-neutral-300 bg-transparent p-3 dark:border-neutral-700" />
      <button onClick={kirim} disabled={loading || !teks.trim()}
        className="mt-3 w-full rounded-2xl bg-emerald-700 py-3 font-bold text-white disabled:opacity-50">
        Analisis
      </button>
      {err && <p className="mt-3 rounded-2xl bg-amber-50 p-3 text-sm text-amber-800 dark:bg-amber-950 dark:text-amber-200">{err}</p>}
      {hasil && <pre className="mt-3 whitespace-pre-wrap rounded-2xl border border-neutral-200 p-4 text-sm leading-relaxed dark:border-neutral-800">{hasil}</pre>}
      <h2 className="mt-7 text-lg font-bold">Materi Dasar</h2>
      <div className="mt-2 space-y-2">
        {MATERI.map((x) => (
          <div key={x.judul} className="rounded-2xl border border-neutral-200 p-4 dark:border-neutral-800">
            <p className="font-bold">{x.judul}</p>
            <p className="my-2 text-xl" dir="rtl">{x.arab}</p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">{x.isi}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-neutral-500">Analisis lokal bisa keliru, cek lagi ke guru/kitab untuk i'rab dan teks agama.</p>
    </main>
  );
}
