import { useEffect, useRef } from "react";

/**
 * Gulir otomatis pelan di mode baca (Qur'an & Yasin).
 *
 * Dipakai bersama: kecepatan 11 px/detik (kira-kira 1 baris tiap 5 detik di
 * ukuran teks sedang). Langsung jalan saat halaman baca dibuka — tidak perlu
 * buka pengaturan dulu. Berhenti sendiri di ujung halaman (atau kalau
 * halaman memang pendek). Ketuk layar atau geser manual TIDAK
 * memberhentikannya — geser hanya memindah posisi, gulir pelan lanjut
 * dari posisi baru. Satu-satunya cara mematikan: tombol "Gulir Otomatis"
 * di pengaturan baca (permintaan Adam 2026-11-24: pill "ketuk untuk
 * berhenti" dihapus).
 *
 * Pelajaran dari bug 2026-11-23: scrollBy dengan pecahan piksel (0,13 px
 * per frame) ternyata tidak menggerakkan halaman — pecahan dikumpulkan dulu
 * lalu digulir per piksel bulat, dan scrollTop ditulis langsung ke
 * documentElement (dengan fallback ke body).
 */
export const AUTO_SCROLL_SPEED_PX_PER_SEC = 11;

/**
 * Tahan layar tetap menyala selama gulir otomatis jalan (permintaan Adam
 * 2026-12-25: ngaji auto-scroll tidak menyentuh layar, jadi HP keburu
 * mati sendiri di tengah bacaan).
 *
 * Pakai Screen Wake Lock API ("screen"). Hanya diminta saat `active`
 * (gulir jalan di mode baca) dan dilepas begitu gulir berhenti, lembar
 * menu dibuka (running jadi false), atau komponen ditutup — di luar mode
 * baca layar kembali normal mengikuti pengaturan HP, biar baterai hemat.
 *
 * Browser melepas wake lock sendiri saat halaman disembunyikan (pindah
 * aplikasi / layar dimatikan manual), jadi saat halaman terlihat lagi
 * dan gulir masih jalan, lock diminta ulang.
 *
 * Kalau API tidak ada (browser lama) atau permintaan ditolak (mis. mode
 * hemat baterai), diam saja: ngaji tetap jalan, layar mengikuti timeout
 * HP seperti sebelumnya. Wake lock butuh konteks aman (https/localhost).
 */
function useScreenWakeLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    if (typeof navigator === "undefined" || !("wakeLock" in navigator)) return;

    let cancelled = false;
    let sentinel: WakeLockSentinel | null = null;
    let requesting = false;

    const request = async () => {
      if (cancelled || requesting || sentinel) return;
      if (document.visibilityState !== "visible") return;
      requesting = true;
      try {
        const lock = await navigator.wakeLock.request("screen");
        if (cancelled) {
          // Gulir sudah berhenti saat permintaan masih jalan: langsung lepas.
          lock.release().catch(() => {});
          return;
        }
        sentinel = lock;
        lock.addEventListener("release", () => {
          if (sentinel === lock) sentinel = null;
        });
      } catch {
        // Ditolak browser: abaikan, layar ikut timeout HP.
      } finally {
        requesting = false;
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") void request();
    };

    void request();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisibilityChange);
      const lock = sentinel;
      sentinel = null;
      lock?.release().catch(() => {});
    };
  }, [active]);
}

export function useAutoScrollLoop(opts: {
  /** Apakah gulir otomatis sedang menyala (state di komponen pemilik). */
  running: boolean;
  /** Konten sudah selesai dimuat (bukan loading) — kalau belum, tunggu. */
  ready: boolean;
  /** Dipanggil saat gulir berhenti sendiri (ujung halaman / halaman pendek).
   *  Hanya mematikan state jalan saat itu — bukan preferensi. */
  onStop: () => void;
}) {
  const { running, ready, onStop } = opts;
  const onStopRef = useRef(onStop);
  onStopRef.current = onStop;

  // Selama gulir jalan layar ditahan menyala; berhenti = dilepas.
  useScreenWakeLock(running);

  useEffect(() => {
    if (!running) return;
    const el = document.documentElement;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const noRoom = el.scrollHeight <= window.innerHeight + 4;
      if (noRoom) {
        // Konten belum dimuat: tunggu saja (teks masih datang).
        if (!ready) {
          raf = requestAnimationFrame(tick);
          return;
        }
        // Sudah dimuat tapi halaman memang pendek: berhenti.
        onStopRef.current();
        return;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= el.scrollHeight - 4;
      if (atBottom) {
        onStopRef.current();
        return;
      }
      acc += AUTO_SCROLL_SPEED_PX_PER_SEC * dt;
      const step = Math.floor(acc);
      if (step >= 1) {
        acc -= step;
        const before = el.scrollTop;
        el.scrollTop += step;
        if (el.scrollTop === before) document.body.scrollTop += step;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
    };
  }, [running, ready]);
}
