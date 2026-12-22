"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Card, Chip, Icon, Note, PageHeader, ProgressBar, StarBadge, toArabicIndic } from "@/components/ui";
import { useProgress } from "@/lib/store";
import {
  HIJAIYAH,
  JUZ30_LIST,
  JUZ30_SURAHS,
  QARIS,
  SURAT_PILIHAN,
  juzForPage,
  juzOfSurah,
  pageRangeOfJuz,
  surahAudioUrl,
  surahsInJuz,
} from "@/lib/data";
import {
  QURAN_SOURCE_NOTE,
  TAFSIR_SOURCE_LABEL,
  embeddedSurahMeta,
  fetchAyahTafsir,
  fetchSurahMsi,
  fetchSurahText,
  fetchSurahTajweed,
  fetchSurahUthmani,
  getSurahList,
  type SurahMeta,
} from "@/lib/api";
import { useBookmarks } from "@/lib/bookmarks";
import { JUZ_SAJDAH_LEGEND, SIFIR_LEGEND, TAJWEED_LEGEND, WAQAF_LEGEND } from "@/lib/tajweed";
import { mapTajweedSurah } from "@/lib/tajweed-map";
import { useAutoScrollLoop } from "@/lib/autoscroll";
import {
  CSS_FULLSCREEN_CLASS,
  normalizeArabicText,
  restoreSakinahSukun,
  READER_FONT_SIZES,
  READER_FONT_SIZE_LABELS,
  useFullscreen,
  useReaderFontSize,
} from "@/lib/reading";

// ---------- Hafalan Juz 30 ----------
export function HafalanPage() {
  const { progress, toggleHafalan, addPoints, setMissionProgress } = useProgress();
  const doneCount = Object.values(progress.hafalanDone).filter(Boolean).length;
  return (
    <div>
      <PageHeader title="Hafalan Juz 30" subtitle={`${doneCount}/${JUZ30_SURAHS.length} surah ditandai hafal`} backHref="/quran" />
      <div className="mb-3">
        <ProgressBar value={doneCount} max={JUZ30_SURAHS.length} />
      </div>
      <div className="flex flex-col gap-3">
        {JUZ30_SURAHS.map((s) => {
          const done = !!progress.hafalanDone[s.no];
          return (
            <Card key={s.no}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-extrabold text-neutral-900 dark:text-neutral-100">
                    {s.no}. {s.name} <span className="font-normal text-neutral-500 dark:text-neutral-400">({s.ayahs} ayat)</span>
                  </p>
                  <p className="arabic text-xl text-[#0B3D39] dark:text-[#D4AF37]">{s.arabicName}</p>
                </div>
                <button
                  onClick={() => {
                    const was = !!progress.hafalanDone[s.no];
                    toggleHafalan(s.no);
                    if (!was) {
                      addPoints(10);
                      setMissionProgress("hafalan-count", doneCount + 1);
                    }
                  }}
                  className={`flex shrink-0 items-center gap-1 rounded-full px-4 py-2 text-sm font-bold ${done ? "bg-[#0B3D39] text-white dark:bg-[#D4AF37] dark:text-[#0A0A0A]" : "bg-[#F5F5F4] text-neutral-600 dark:bg-white/10 dark:text-neutral-300"}`}
                >
                  {done && <Icon name="check" className="h-4 w-4" />}
                  {done ? "Hafal" : "Tandai Hafal"}
                </button>
              </div>
              <p className="mushaf mt-2 border-t border-black/5 pt-2 text-right text-lg leading-loose text-neutral-700 dark:border-white/10 dark:text-neutral-300">
                {normalizeArabicText(s.arabic[0])}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">{s.translation[0]}</p>
            </Card>
          );
        })}
      </div>
      <div className="mt-3">
        <Note>Menandai satu surah sebagai hafal memberi +10 poin.</Note>
      </div>
    </div>
  );
}

// ---------- Huruf Hijaiyah ----------
export function HijaiyahPage() {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <div>
      <PageHeader title="Huruf Hijaiyah" subtitle="Ketuk huruf untuk melihat namanya" backHref="/quran" />
      <div className="grid grid-cols-4 gap-3">
        {HIJAIYAH.map((h, i) => (
          <button
            key={h.arabic + i}
            onClick={() => setSelected(i)}
            className={`rounded-2xl bg-white p-4 text-center shadow-sm ring-1 transition active:scale-95 dark:bg-[#171717] ${selected === i ? "ring-2 ring-[#0A0A0A] dark:ring-[#D4AF37]" : "ring-black/5 dark:ring-white/10"}`}
          >
            <span className="arabic block text-3xl text-neutral-900 dark:text-neutral-100">{h.arabic}</span>
            <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400">{selected === i ? h.name : "?"}</span>
          </button>
        ))}
      </div>
      {selected !== null && (
        <Card className="mt-4 text-center">
          <p className="arabic text-5xl text-[#0B3D39] dark:text-[#D4AF37]">{HIJAIYAH[selected].arabic}</p>
          <p className="mt-2 text-xl font-extrabold text-neutral-900 dark:text-neutral-100">{HIJAIYAH[selected].name}</p>
        </Card>
      )}
    </div>
  );
}

// ---------- Suara & Qari ----------
export function QariPage() {
  const [qari, setQari] = useState(QARIS[0]);
  const [surahNo, setSurahNo] = useState(112);
  const [audioError, setAudioError] = useState(false);
  const url = surahAudioUrl(qari.edition, surahNo);
  const surah = JUZ30_SURAHS.find((s) => s.no === surahNo);
  return (
    <div>
      <PageHeader title="Suara & Qari" subtitle="Dengarkan murattal surah pendek" backHref="/quran" />
      <Card>
        <p className="mb-2 text-sm font-bold text-neutral-900 dark:text-neutral-100">Pilih qari</p>
        <div className="flex flex-wrap gap-2">
          {QARIS.map((q) => (
            <button
              key={q.id}
              onClick={() => {
                setQari(q);
                setAudioError(false);
              }}
              className={`rounded-full px-3 py-2 text-xs font-bold ${qari.id === q.id ? "bg-[#0A0A0A] text-white dark:bg-[#D4AF37] dark:text-[#0A0A0A]" : "bg-[#F5F5F4] text-neutral-600 dark:bg-white/10 dark:text-neutral-300"}`}
            >
              {q.name}
            </button>
          ))}
        </div>
        <p className="mb-2 mt-4 text-sm font-bold text-neutral-900 dark:text-neutral-100">Pilih surah</p>
        <div className="flex flex-wrap gap-2">
          {JUZ30_SURAHS.map((s) => (
            <button
              key={s.no}
              onClick={() => {
                setSurahNo(s.no);
                setAudioError(false);
              }}
              className={`rounded-full px-3 py-2 text-xs font-bold ${surahNo === s.no ? "bg-[#0A0A0A] text-white dark:bg-[#D4AF37] dark:text-[#0A0A0A]" : "bg-[#F5F5F4] text-neutral-600 dark:bg-white/10 dark:text-neutral-300"}`}
            >
              {s.name}
            </button>
          ))}
        </div>
        <div className="mt-4">
          <p className="mb-2 text-sm font-bold text-neutral-900 dark:text-neutral-100">
            {surah?.name} — {qari.name}
          </p>
          <audio
            key={url}
            controls
            preload="none"
            className="w-full"
            onError={() => setAudioError(true)}
            src={url}
          />
          {audioError && (
            <p className="mt-2 text-xs leading-relaxed text-red-600 dark:text-red-400">
              Audio tidak bisa dimuat dari server (periksa koneksi internet atau coba qari lain).
              Tidak ada audio palsu di sini — pemutar hanya memutar rekaman asli dari CDN.
            </p>
          )}
        </div>
      </Card>
      <div className="mt-3">
        <Note>
          Audio diambil dari Islamic Network CDN (cdn.islamic.network), rekaman qari asli. Untuk
          surah di luar Juz 30, gunakan menu Baca Al-Qur&apos;an.
        </Note>
      </div>
    </div>
  );
}

// ---------- Surat Pilihan ----------
export function SuratPilihanPage() {
  const [showJuz30, setShowJuz30] = useState(false);

  if (showJuz30) {
    return (
      <div>
        <div className="mb-4">
          <button
            onClick={() => setShowJuz30(false)}
            className="mb-2 inline-flex items-center gap-1 text-sm font-semibold text-[#0B3D39] dark:text-[#D4AF37]"
          >
            <Icon name="arrow-left" className="h-4 w-4" /> Kembali
          </button>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Juz Amma</h1>
          <span className="mt-2 block h-0.5 w-10 rounded-full bg-[#C9A227]" aria-hidden />
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            Juz 30 · 37 surah · ketuk surah untuk membacanya
          </p>
        </div>
        <div className="flex flex-col gap-2">
          {JUZ30_LIST.map((s) => (
            <Link key={s.no} href={`/quran/baca?surah=${s.no}`}>
              <Card>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F5F4] text-sm font-extrabold text-[#0B3D39] dark:bg-white/10 dark:text-[#D4AF37]">
                      {s.no}
                    </span>
                    <div>
                      <p className="font-extrabold text-neutral-900 dark:text-neutral-100">{s.name}</p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">{s.ayahs} ayat</p>
                    </div>
                  </div>
                  <span className="flex shrink-0 items-center gap-2">
                    <span className="arabic text-xl text-[#0B3D39] dark:text-[#D4AF37]">{s.arabicName}</span>
                    <Icon name="chevron-right" className="h-4 w-4 opacity-40" />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-3">
          <Note>{QURAN_SOURCE_NOTE}</Note>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Surat Pilihan" subtitle="Surat-surat pilihan untuk dibaca setiap hari" backHref="/quran" />
      <div className="flex flex-col gap-3">
        {SURAT_PILIHAN.map((e) => {
          const inner = (
            <Card>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-extrabold text-neutral-900 dark:text-neutral-100">{e.label}</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{e.desc}</p>
                </div>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="arabic text-2xl text-[#0B3D39] dark:text-[#D4AF37]">{e.arabic}</span>
                  <Icon name="chevron-right" className="h-4 w-4 opacity-40" />
                </span>
              </div>
            </Card>
          );
          if (e.juz != null) {
            return (
              <div key={e.slug} onClick={() => setShowJuz30(true)} className="cursor-pointer">
                {inner}
              </div>
            );
          }
          return (
            <Link key={e.slug} href={`/quran/baca?surah=${e.surah}`}>
              {inner}
            </Link>
          );
        })}
      </div>
      <div className="mt-3">
        <Note>
          Dibuka di Baca Al-Qur&apos;an — teks Arab, terjemahan Kemenag, dan warna tajwid
          mengikuti pengaturan bacaanmu.
        </Note>
      </div>
    </div>
  );
}

// ---------- Baca Al-Qur'an ----------
type ApiSurah = {
  number: number;
  englishName: string;
  name: string;
  ayahs: { numberInSurah: number; text: string }[];
};

type Tab = "sura" | "page" | "juz" | "hizb";

export function BacaPage() {
  const { progress, setLastRead } = useProgress();

  // ----- Daftar surah -----
  const [surahs, setSurahs] = useState<SurahMeta[] | null>(null);
  const [listError, setListError] = useState(false);
  const [tab, setTab] = useState<Tab>("sura");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [juzFilter, setJuzFilter] = useState<number | null>(null);
  const [pageInput, setPageInput] = useState("");
  const [pageInfo, setPageInfo] = useState<{ page: number; juz: number; surah: number } | null>(null);

  // ----- Mode baca -----
  const [readerSurah, setReaderSurah] = useState<number | null>(null);
  const [apiSurah, setApiSurah] = useState<ApiSurah | null>(null);
  const [apiTrans, setApiTrans] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showTranslation, setShowTranslation] = useState(true);
  const [showTajweed, setShowTajweed] = useState(true);
  const [tajweedLines, setTajweedLines] = useState<string[] | null>(null);
  const [uthmaniLines, setUthmaniLines] = useState<string[] | null>(null);
  const [msiLines, setMsiLines] = useState<string[] | null>(null);
  // Ukuran teks baca bersama (A- A A+ A++, tersimpan di localStorage).
  const { size: fontSize, setSize: setFontSize, arabicClass: fontSizeClass } =
    useReaderFontSize();
  const fs = useFullscreen();
  const [settingsOpen, setSettingsOpen] = useState(false);
  // Gulir otomatis langsung jalan saat buka surah — tidak perlu buka
  // pengaturan dulu (permintaan Adam 2026-11-23). Tombol pill di bawah
  // untuk berhenti; buka surah lain langsung jalan lagi.
  const [autoScroll, setAutoScroll] = useState(true);
  const [ayahJumpOpen, setAyahJumpOpen] = useState(false);
  const [ayahInput, setAyahInput] = useState("");
  const [qari, setQari] = useState(QARIS[0]);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  // Menu popup saat ketuk ayat (Adam 2026-11-29): ketuk ayat membuka
  // lembar menu, BUKAN langsung menandai terakhir dibaca. lastRead
  // HANYA berubah lewat baris "Tandai Terakhir Dibaca" (markAyah) atau
  // "Lompat ke Ayat" (jumpToAyah) — membuka menu tidak mengubah apa pun.
  const [ayahMenu, setAyahMenu] = useState<number | null>(null);
  const [tafsirAyah, setTafsirAyah] = useState<number | null>(null);
  const [tafsirText, setTafsirText] = useState<string | null>(null);
  const [tafsirLoading, setTafsirLoading] = useState(false);
  const [tafsirError, setTafsirError] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [pendingJump, setPendingJump] = useState<{ surahNo: number; ayah: number } | null>(null);
  const { bookmarks, addBookmark, removeBookmark, isBookmarked } = useBookmarks();

  useEffect(() => {
    let alive = true;
    getSurahList()
      .then((list) => alive && setSurahs(list))
      .catch(() => {
        if (!alive) return;
        setSurahs(embeddedSurahMeta());
        setListError(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  // Gulir otomatis langsung jalan saat buka surah (tanpa buka pengaturan).
  // Hanya di mode baca — daftar surah tidak ikut menggulir. Dijeda
  // sementara saat lembar menu/tafsir/penanda terbuka (pengaturan TIDAK
  // berubah — gulir lanjut lagi begitu lembar ditutup).
  useAutoScrollLoop({
    running:
      autoScroll &&
      readerSurah != null &&
      ayahMenu == null &&
      tafsirAyah == null &&
      !bookmarksOpen,
    ready: !loading,
    onStop: () => setAutoScroll(false),
  });

  // Buka surah langsung dari menu Surat Pilihan (?surah=N). Query dibersihkan
  // setelah dibaca supaya refresh tidak membuka surah lama.
  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get("surah"));
    if (Number.isInteger(n) && n >= 1 && n <= 114) {
      setReaderSurah(n);
      window.history.replaceState(null, "", "/quran/baca");
      window.scrollTo({ top: 0 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const embedded = readerSurah != null ? JUZ30_SURAHS.find((s) => s.no === readerSurah) : undefined;

  useEffect(() => {
    if (readerSurah == null) return;
    if (embedded) {
      setApiSurah(null);
      setApiTrans([]);
      setError("");
      return;
    }
    let alive = true;
    setLoading(true);
    setError("");
    fetchSurahText(readerSurah)
      .then(({ arabic, translation }) => {
        if (!alive) return;
        setApiSurah({ ayahs: arabic.map((text) => ({ text })) } as never);
        setApiTrans(translation);
      })
      .catch(
        () =>
          alive &&
          setError(
            "Tidak bisa memuat surah dari Quran.com API (cadangan AlQuran Cloud juga gagal). Periksa koneksi internet."
          )
      )
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [readerSurah, embedded]);

  // Warna tajwid + tanda maddah + tanda waqaf + sifir: dimuat terpisah
  // dari teks polos (sumber sama, Quran.com), untuk semua surah termasuk
  // yang tertanam di Juz 30. Dimuat setiap kali surah dibuka — BUKAN
  // hanya saat toggle Warna Tajwid ON — karena pemetaan yang sama juga
  // mengembalikan tanda maddah (mad panjang), saktah, dan sifir ke teks,
  // dan tanda-tanda itu harus tampil juga saat warna dimatikan.
  // Teks Uthmani polos = sumber sifir (teks tajwid HTML membuang hampir
  // semua sifir). Teks MSI (equran.id) = sumber tanda waqaf MSI,
  // termasuk yang di AKHIR ayat (teks Uthmani/Madinah tidak memilikinya).
  // Gagal = teks polos (tanpa sifir/waqaf MSI, waqaf Madinah yang sudah
  // ada di teks Simple + maddah tetap dari jalur Simple bila tersedia).
  useEffect(() => {
    if (readerSurah == null) {
      setTajweedLines(null);
      setUthmaniLines(null);
      setMsiLines(null);
      return;
    }
    let alive = true;
    fetchSurahTajweed(readerSurah)
      .then((lines) => alive && setTajweedLines(lines))
      .catch(() => alive && setTajweedLines(null));
    fetchSurahUthmani(readerSurah)
      .then((lines) => alive && setUthmaniLines(lines))
      .catch(() => alive && setUthmaniLines(null));
    fetchSurahMsi(readerSurah)
      .then((lines) => alive && setMsiLines(lines))
      .catch(() => alive && setMsiLines(null));
    return () => {
      alive = false;
    };
  }, [readerSurah]);

  const arabicLines = useMemo(
    () =>
      embedded
        ? embedded.arabic.map((t) => normalizeArabicText(t))
        : apiSurah?.ayahs.map((a) => a.text) ?? [],
    [embedded, apiSurah]
  );
  const tajweedAvailable =
    tajweedLines != null && tajweedLines.length === arabicLines.length;
  const tajweedOn = showTajweed && tajweedAvailable;
  // Warna tajwid dipetakan dari teks Uthmani sumber ke ejaan Simple yang
  // ditampilkan — ejaan TIDAK berubah saat toggle tajwid dimatikan atau
  // dinyalakan. Dihitung sekali per surah (memo, bukan per render).
  // mapTajweedSurah mengembalikan per ayat: html (warna + maddah + sifir
  // + saktah + waqaf MSI) dan plain (teks Simple + tanda yang
  // dikembalikan, tanpa warna — dipakai saat toggle OFF, supaya tanda
  // mad panjang, saktah, sifir, dan waqaf MSI tetap tampil).
  const mappedTajweedLines = useMemo(() => {
    if (!tajweedAvailable || tajweedLines == null) return null;
    return mapTajweedSurah(
      tajweedLines,
      arabicLines,
      uthmaniLines ?? undefined,
      msiLines ?? undefined,
      readerSurah ?? undefined
    );
  }, [tajweedAvailable, tajweedLines, arabicLines, uthmaniLines, msiLines, readerSurah]);
  const transLines = embedded ? embedded.translation : apiTrans;
  const readerMeta =
    surahs?.find((s) => s.number === readerSurah) ??
    embeddedSurahMeta().find((s) => s.number === readerSurah);
  const readerJuz = readerSurah != null ? juzOfSurah(readerSurah) : 30;
  const audioUrl = readerSurah != null ? surahAudioUrl(qari.edition, readerSurah) : "";
  const lastReadAyah = progress.lastRead?.surahNo === readerSurah ? progress.lastRead.ayah : null;

  useEffect(() => {
    setAudioPlaying(false);
  }, [audioUrl]);

  const openReader = (no: number) => {
    setReaderSurah(no);
    setSettingsOpen(false);
    setAyahJumpOpen(false);
    setAyahInput("");
    setAyahMenu(null);
    setTafsirAyah(null);
    setBookmarksOpen(false);
    window.scrollTo({ top: 0 });
  };

  const markAyah = (ayah: number) => {
    if (readerSurah == null) return;
    const name = readerMeta?.englishName ?? `Surah ${readerSurah}`;
    setLastRead({ surahNo: readerSurah, surahName: name, ayah, at: new Date().toISOString() });
  };

  const jumpToAyah = (ayah: number) => {
    markAyah(ayah);
    const el = document.getElementById(`ayah-${ayah}`);
    // Langsung (auto), bukan smooth: gulir halus dibatalkan oleh loop
    // gulir otomatis yang menulis scrollTop tiap frame (2026-11-23).
    if (el) el.scrollIntoView({ behavior: "auto", block: "center" });
  };

  // Buka surah langsung di ayat terakhir dibaca (sekali per surah),
  // begitu teksnya selesai dimuat — tidak perlu mencari dengan menggulir
  // (permintaan Adam 2026-11-23).
  const jumpedToLastReadRef = useRef(false);
  useEffect(() => {
    jumpedToLastReadRef.current = false;
  }, [readerSurah]);
  useEffect(() => {
    if (readerSurah == null || loading) return;
    if (arabicLines.length === 0) return;
    if (lastReadAyah == null || jumpedToLastReadRef.current) return;
    jumpedToLastReadRef.current = true;
    const t = window.setTimeout(() => jumpToAyah(lastReadAyah), 150);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [readerSurah, loading, arabicLines, lastReadAyah]);

  const toggleAudio = () => {
    const el = audioRef.current;
    if (!el) return;
    if (audioPlaying) {
      el.pause();
      setAudioPlaying(false);
    } else {
      void el.play().catch(() => setAudioPlaying(false));
      setAudioPlaying(true);
    }
  };

  // ---------- Menu popup ayat: toast, salin, bagikan, tafsir ----------
  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current != null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  };

  const closeAyahMenu = () => {
    setAyahMenu(null);
    setTafsirAyah(null);
  };

  // Tutup lembar (menu / tafsir / penanda) dengan Escape.
  useEffect(() => {
    if (ayahMenu == null && tafsirAyah == null && !bookmarksOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeAyahMenu();
        setBookmarksOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ayahMenu, tafsirAyah, bookmarksOpen]);

  const ayahShareText = (ayah: number) => {
    const arabic = arabicLines[ayah - 1] ?? "";
    const trans = transLines[ayah - 1] ?? "";
    const name = readerMeta?.englishName ?? `Surah ${readerSurah}`;
    return `${arabic}\n${trans}\nQS. ${name} : ${ayah}`;
  };

  const copyText = async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        return ok;
      } catch {
        return false;
      }
    }
  };

  const copyAyah = async (ayah: number) => {
    const ok = await copyText(ayahShareText(ayah));
    showToast(ok ? "Ayat disalin" : "Gagal menyalin ayat");
  };

  const shareAyah = async (ayah: number) => {
    const text = ayahShareText(ayah);
    const name = readerMeta?.englishName ?? `Surah ${readerSurah}`;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `QS. ${name} : ${ayah}`, text });
        showToast("Ayat dibagikan");
        return;
      } catch {
        // Dibatalkan pengguna — diam saja.
        return;
      }
    }
    const ok = await copyText(text);
    showToast(ok ? "Ayat disalin — tempel di mana saja" : "Gagal membagikan ayat");
  };

  const toggleBookmark = (ayah: number) => {
    if (readerSurah == null) return;
    const name = readerMeta?.englishName ?? `Surah ${readerSurah}`;
    if (isBookmarked(readerSurah, ayah)) {
      removeBookmark(readerSurah, ayah);
      showToast("Penanda dihapus");
    } else {
      addBookmark({ surahNo: readerSurah, surahName: name, ayah });
      showToast("Ditambah ke Penanda");
    }
  };

  // Lompat ke ayat + putar audio surah. Audio adalah satu file per surah
  // (tidak bisa seek ke ayat tertentu) — jadi diputar dari awal surah.
  const jumpAndPlay = (ayah: number) => {
    closeAyahMenu();
    jumpToAyah(ayah);
    const el = audioRef.current;
    if (el) {
      void el.play().catch(() => {});
      setAudioPlaying(true);
    }
  };

  // Muat tafsir begitu tampilan tafsir dibuka (bukan saat menu dibuka).
  useEffect(() => {
    if (tafsirAyah == null || readerSurah == null) return;
    let alive = true;
    setTafsirText(null);
    setTafsirError(false);
    setTafsirLoading(true);
    fetchAyahTafsir(readerSurah, tafsirAyah)
      .then((t) => {
        if (alive) setTafsirText(t);
      })
      .catch(() => {
        if (alive) setTafsirError(true);
      })
      .finally(() => {
        if (alive) setTafsirLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [tafsirAyah, readerSurah]);

  // Lompat tertunda (dari daftar Penanda): tunggu surah selesai dimuat
  // dulu, baru gulir ke ayatnya — pola yang sama seperti lompat ke
  // terakhir dibaca saat buka surah.
  useEffect(() => {
    if (pendingJump == null || readerSurah !== pendingJump.surahNo || loading) return;
    if (arabicLines.length === 0) return;
    const t = window.setTimeout(() => {
      jumpToAyah(pendingJump.ayah);
      setPendingJump(null);
    }, 150);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingJump, readerSurah, loading, arabicLines]);

  const filteredSurahs = useMemo(() => {
    if (!surahs) return [];
    let list = surahs;
    if (juzFilter != null) {
      const [from, to] = surahsInJuz(juzFilter);
      list = list.filter((s) => s.number >= from && s.number <= to);
    }
    const s = search.trim().toLowerCase();
    if (!s) return list;
    return list.filter(
      (m) =>
        m.englishName.toLowerCase().includes(s) ||
        m.name.includes(search.trim()) ||
        String(m.number) === s
    );
  }, [surahs, search, juzFilter]);

  const lastRead = progress.lastRead;

  // ================= MODE BACA (mushaf) =================
  if (readerSurah != null) {
    const [chipFrom, chipTo] = surahsInJuz(readerJuz);
    const chipSurahs: { no: number; name: string }[] = [];
    for (let n = chipTo; n >= chipFrom; n--) {
      const m = surahs?.find((s) => s.number === n) ?? embeddedSurahMeta().find((s) => s.number === n);
      if (m) chipSurahs.push({ no: n, name: m.englishName });
    }
    const surahTitle = readerMeta
      ? `${readerMeta.number}. ${readerMeta.englishName}`
      : `Surah ${readerSurah}`;

    return (
      <div ref={fs.ref} className={fs.cssActive ? CSS_FULLSCREEN_CLASS : undefined}>
        {/* Header hitam ala mushaf */}
        <div
          className={`sticky z-30 mb-3 rounded-2xl bg-[#0A0A0A] px-3 py-2.5 text-white shadow-md ${
            fs.active ? "top-0" : "top-16"
          }`}
        >
          <div className="flex items-center gap-1">
            <button
              onClick={() => setReaderSurah(null)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/85 hover:bg-white/10"
              aria-label="Kembali ke daftar surah"
            >
              <Icon name="arrow-left" className="h-5 w-5" />
            </button>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-base font-extrabold">Juz {readerJuz}</p>
              <p className="truncate text-xs text-white/60">{surahTitle}</p>
            </div>
            <button
              onClick={toggleAudio}
              className={`relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10 ${audioPlaying ? "text-[#D4AF37]" : "text-white/85"}`}
              aria-label={audioPlaying ? "Jeda audio" : "Putar audio"}
            >
              <Icon name="audio" className="h-5 w-5" />
              {audioPlaying && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#D4AF37]" />}
            </button>
            <button
              onClick={() => setAyahJumpOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/85 hover:bg-white/10"
              aria-label="Cari ayat"
            >
              <Icon name="search" className="h-5 w-5" />
            </button>
            <button
              onClick={() => setBookmarksOpen(true)}
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-white/85 hover:bg-white/10"
              aria-label="Penanda"
            >
              <Icon name="bookmark" className="h-5 w-5" />
              {bookmarks.length > 0 && (
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#D4AF37]" />
              )}
            </button>
            <button
              onClick={fs.toggle}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/85 hover:bg-white/10"
              aria-label={fs.active ? "Keluar dari layar penuh" : "Layar penuh"}
            >
              <Icon name={fs.active ? "minimize" : "maximize"} className="h-5 w-5" />
            </button>
            <div className="relative">
              <button
                onClick={() => setSettingsOpen((v) => !v)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-white/85 hover:bg-white/10"
                aria-label="Pengaturan tampilan"
              >
                <Icon name="settings" className="h-5 w-5" />
              </button>
              {settingsOpen && (
                <div className="absolute right-0 top-11 w-56 rounded-2xl bg-white p-3 text-neutral-900 shadow-xl ring-1 ring-black/10 dark:bg-[#171717] dark:text-neutral-100 dark:ring-white/10">
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Tampilan baca
                  </p>
                  <button
                    onClick={() => setShowTranslation((v) => !v)}
                    className="flex w-full items-center justify-between rounded-xl px-2 py-2 text-sm font-bold hover:bg-black/5 dark:hover:bg-white/5"
                  >
                    <span className="flex items-center gap-2">
                      <Icon name="eye" className="h-4 w-4" /> Terjemahan
                    </span>
                    <span className="text-xs text-[#0B3D39] dark:text-[#D4AF37]">
                      {showTranslation ? "Tampil" : "Sembunyi"}
                    </span>
                  </button>
                  <button
                    onClick={() => setShowTajweed((v) => !v)}
                    className="flex w-full items-center justify-between rounded-xl px-2 py-2 text-sm font-bold hover:bg-black/5 dark:hover:bg-white/5"
                  >
                    <span className="flex items-center gap-2">
                      <Icon name="droplet" className="h-4 w-4" /> Warna Tajwid
                    </span>
                    <span className="text-xs text-[#0B3D39] dark:text-[#D4AF37]">
                      {showTajweed ? "Tampil" : "Sembunyi"}
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      setAutoScroll((v) => !v);
                      setSettingsOpen(false);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-2 py-2 text-sm font-bold hover:bg-black/5 dark:hover:bg-white/5"
                  >
                    <span className="flex items-center gap-2">
                      <Icon name="play" className="h-4 w-4" /> Gulir Otomatis
                    </span>
                    <span className="text-xs text-[#0B3D39] dark:text-[#D4AF37]">
                      {autoScroll ? "Aktif (pelan)" : "Mati"}
                    </span>
                  </button>
                  <div className="mt-1 flex items-center justify-between rounded-xl px-2 py-2">
                    <span className="text-sm font-bold">Ukuran teks</span>
                    <span className="flex gap-1">
                      {READER_FONT_SIZES.map((s) => (
                        <button
                          key={s}
                          onClick={() => setFontSize(s)}
                          aria-label={`Ukuran teks ${READER_FONT_SIZE_LABELS[s]}`}
                          className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                            fontSize === s
                              ? "bg-[#0A0A0A] text-white dark:bg-[#D4AF37] dark:text-[#0A0A0A]"
                              : "bg-black/5 dark:bg-white/10"
                          }`}
                        >
                          {READER_FONT_SIZE_LABELS[s]}
                        </button>
                      ))}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Chip surah dalam juz yang sama */}
        <div className="no-scrollbar -mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-1">
          {chipSurahs.map((c) => (
            <button
              key={c.no}
              onClick={() => openReader(c.no)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold ${
                c.no === readerSurah
                  ? "bg-[#0A0A0A] text-white dark:bg-[#D4AF37] dark:text-[#0A0A0A]"
                  : "bg-white text-neutral-600 ring-1 ring-black/10 dark:bg-[#171717] dark:text-neutral-300 dark:ring-white/10"
              }`}
            >
              {c.no}. {c.name}
            </button>
          ))}
        </div>

        {/* Pencarian ayat */}
        {ayahJumpOpen && (
          <div className="mb-3 flex gap-2">
            <input
              type="number"
              min={1}
              max={arabicLines.length || 114}
              value={ayahInput}
              onChange={(e) => setAyahInput(e.target.value)}
              placeholder={`Nomor ayat 1–${arabicLines.length || "…"}`}
              className="flex-1 rounded-2xl bg-white px-4 py-2.5 text-sm font-bold ring-1 ring-black/10 outline-none dark:bg-[#171717] dark:ring-white/15"
              aria-label="Nomor ayat"
            />
            <button
              onClick={() => {
                const n = Number(ayahInput);
                if (n >= 1 && n <= arabicLines.length) jumpToAyah(n);
              }}
              className="rounded-2xl bg-[#0A0A0A] px-4 py-2.5 text-sm font-bold text-white dark:bg-[#D4AF37] dark:text-[#0A0A0A]"
            >
              Buka ayat
            </button>
          </div>
        )}

        {/* Pemutar audio (rekaman qari asli, CDN yang sama) */}
        <Card className="mb-3">
          <p className="mb-2 flex items-center gap-2 text-sm font-bold text-neutral-900 dark:text-neutral-100">
            <Icon name="audio" className="h-4 w-4 text-[#0B3D39] dark:text-[#D4AF37]" />
            Dengarkan — {qari.name}
          </p>
          <div className="mb-3 flex flex-wrap gap-2">
            {QARIS.map((q) => (
              <button
                key={q.id}
                onClick={() => setQari(q)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold ${qari.id === q.id ? "bg-[#0A0A0A] text-white dark:bg-[#D4AF37] dark:text-[#0A0A0A]" : "bg-[#F5F5F4] text-neutral-600 dark:bg-white/10 dark:text-neutral-300"}`}
              >
                {q.name}
              </button>
            ))}
          </div>
          <audio
            ref={audioRef}
            key={audioUrl}
            controls
            preload="none"
            className="w-full"
            src={audioUrl}
            onPlay={() => setAudioPlaying(true)}
            onPause={() => setAudioPlaying(false)}
            onEnded={() => setAudioPlaying(false)}
          />
        </Card>

        {/* Penanda posisi terakhir dibaca */}
        {lastReadAyah != null && (
          <button
            onClick={() => jumpToAyah(lastReadAyah)}
            className="mb-3 flex w-full items-center justify-between rounded-2xl bg-[#0B3D39]/5 px-4 py-3 text-left ring-1 ring-[#0B3D39]/20 dark:bg-[#D4AF37]/10 dark:ring-[#D4AF37]/25"
          >
            <span className="text-sm font-bold text-[#0B3D39] dark:text-[#D4AF37]">
              Terakhir dibaca: Ayat {lastReadAyah}
            </span>
            <span className="text-xs font-bold text-[#0B3D39] dark:text-[#D4AF37]">Lanjutkan</span>
          </button>
        )}

        {/* Teks mushaf */}
        <Card className="px-4 py-6 sm:px-6">
          {loading ? (
            <p className="text-center text-sm text-neutral-500 dark:text-neutral-400">
              Memuat surah dari Quran.com API…
            </p>
          ) : error ? (
            <div className="text-center">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              <button
                onClick={() => openReader(112)}
                className="mt-3 rounded-full bg-[#0A0A0A] px-4 py-2 text-xs font-bold text-white dark:bg-[#D4AF37] dark:text-[#0A0A0A]"
              >
                Buka Al-Ikhlas (tersimpan offline)
              </button>
            </div>
          ) : (
            <>
              {readerSurah !== 1 && readerSurah !== 9 && (
                <p className={`mushaf mb-5 !text-center text-neutral-900 dark:text-neutral-100 ${fontSizeClass}`}>
                  {normalizeArabicText("بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ")}
                </p>
              )}
              <p className={`mushaf ${fontSizeClass} text-neutral-900 dark:text-neutral-100`}>
                {arabicLines.map((line, i) => (
                  <span
                    key={i}
                    id={`ayah-${i + 1}`}
                    onClick={() => setAyahMenu(i + 1)}
                    className={`ayah ${lastReadAyah === i + 1 ? "last-read" : ""}`}
                    title={`Ketuk untuk pilihan Ayat ${i + 1}`}
                  >
                    {mappedTajweedLines && showTajweed ? (
                      <span
                        dangerouslySetInnerHTML={{
                          __html: mappedTajweedLines[i].html,
                        }}
                      />
                    ) : mappedTajweedLines ? (
                      mappedTajweedLines[i].plain
                    ) : (
                      restoreSakinahSukun(line)
                    )}{" "}
                    <span className="ayah-mark">{toArabicIndic(i + 1)}</span>{" "}
                  </span>
                ))}
              </p>
              {showTranslation && transLines.length > 0 && (
                <div className="mt-6 border-t border-black/5 pt-4 dark:border-white/10">
                  <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                    Terjemahan
                  </p>
                  {transLines.map((t, i) => (
                    <p key={i} className="mb-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      <span className="font-extrabold text-[#C9A227]">{i + 1}.</span> {t}
                    </p>
                  ))}
                </div>
              )}
            </>
          )}
        </Card>

        {/* Panduan warna tajwid (untuk pemula) */}
        {tajweedOn && (
          <Card className="mt-3">
            <p className="mb-2 text-sm font-extrabold text-neutral-900 dark:text-neutral-100">
              Panduan warna tajwid
            </p>
            <div className="flex flex-wrap gap-2">
              {TAJWEED_LEGEND.map((r) => (
                <span
                  key={r.name}
                  className="flex items-center gap-1.5 rounded-full bg-black/[0.04] px-2.5 py-1.5 text-xs font-bold text-neutral-700 dark:bg-white/5 dark:text-neutral-300"
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: r.swatch }}
                  />
                  {r.name} — {r.desc}
                </span>
              ))}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-neutral-400 dark:text-neutral-500">
              Warna mengikuti hukum bacaan pada hurufnya. Data warna tajwid: Quran.com API
              (dipetakan dari teks Uthmani ke ejaan Simple yang ditampilkan). Matikan lewat
              Pengaturan → Warna Tajwid kalau mau tampilan mushaf polos.
            </p>
          </Card>
        )}

        {/* Tanda waqaf + sifir (Mushaf Standar Indonesia / Kemenag) — bagian
            dari teks, tampil baik saat Warna Tajwid ON maupun OFF, dan di Yasin. */}
        <Card className="mt-3">
          <p className="mb-2 text-sm font-extrabold text-neutral-900 dark:text-neutral-100">
            Tanda waqaf
          </p>
          <div className="flex flex-wrap gap-2">
            {WAQAF_LEGEND.map((r) => (
              <span
                key={r.name}
                className="flex items-center gap-1.5 rounded-full bg-black/[0.04] px-2.5 py-1.5 text-xs font-bold text-neutral-700 dark:bg-white/5 dark:text-neutral-300"
              >
                <span className="mushaf text-lg leading-none text-neutral-900 dark:text-neutral-100">
                  {r.mark}
                </span>
                {r.name} — {r.desc}
              </span>
            ))}
          </div>
          <p className="mb-2 mt-3 text-sm font-extrabold text-neutral-900 dark:text-neutral-100">
            Tanda sifir
          </p>
          <div className="flex flex-wrap gap-2">
            {SIFIR_LEGEND.map((r) => (
              <span
                key={r.name}
                className="flex items-center gap-1.5 rounded-full bg-black/[0.04] px-2.5 py-1.5 text-xs font-bold text-neutral-700 dark:bg-white/5 dark:text-neutral-300"
              >
                <span className="mushaf text-lg leading-none text-neutral-900 dark:text-neutral-100">
                  {r.mark}
                </span>
                {r.name} — {r.desc}
              </span>
            ))}
          </div>
          <p className="mb-2 mt-3 text-sm font-extrabold text-neutral-900 dark:text-neutral-100">
            Penanda juz &amp; sajdah
          </p>
          <div className="flex flex-wrap gap-2">
            {JUZ_SAJDAH_LEGEND.map((r) => (
              <span
                key={r.name}
                className="flex items-center gap-1.5 rounded-full bg-black/[0.04] px-2.5 py-1.5 text-xs font-bold text-neutral-700 dark:bg-white/5 dark:text-neutral-300"
              >
                <span className="mushaf text-lg leading-none text-neutral-900 dark:text-neutral-100">
                  {r.mark}
                </span>
                {r.name} — {r.desc}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-neutral-400 dark:text-neutral-500">
            Tanda waqaf dan sifir mengikuti Mushaf Standar Indonesia (Kemenag RI) dan
            dipetakan dari teks Uthmani ke ejaan Simple yang ditampilkan. Tanda waqaf
            juga ada di akhir ayat (mis. لا di akhir ayat Al-Waqi&apos;ah) — karena
            MSI memang menaruh tanda waqaf di akhir ayat, berbeda dengan Mushaf
            Madinah yang tidak. Penanda juz (۞, awal rub&apos;/perempat juz) dan
            sajdah (۩, akhir ayat sajdah) dikembalikan dari teks Uthmani.
          </p>
        </Card>

        <p className="mt-3 text-center text-xs text-neutral-400 dark:text-neutral-500">
          Ketuk sebuah ayat untuk melihat pilihan: tafsir, salin, bagikan, penanda, dan
          lainnya. {QURAN_SOURCE_NOTE}.
        </p>

        {/* Lembar menu ayat (ketuk ayat) + tampilan tafsir/terjemah */}
        {(ayahMenu != null || tafsirAyah != null) && (
          <div
            className="fixed inset-0 z-[110] flex items-end justify-center sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-label={tafsirAyah != null ? "Tafsir dan terjemah ayat" : "Pilihan ayat"}
          >
            <div
              className="absolute inset-0 bg-black/50"
              onClick={closeAyahMenu}
              aria-hidden
            />
            <div className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white px-5 pb-6 pt-3 shadow-2xl dark:bg-[#171717] sm:rounded-3xl">
              <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-black/15 dark:bg-white/20" aria-hidden />
              {tafsirAyah != null ? (
                <>
                  <div className="mb-3 flex items-center gap-1">
                    <button
                      onClick={() => {
                        const n = tafsirAyah;
                        setTafsirAyah(null);
                        setAyahMenu(n);
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-700 hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/5"
                      aria-label="Kembali ke menu ayat"
                    >
                      <Icon name="arrow-left" className="h-5 w-5" />
                    </button>
                    <h2 className="flex-1 text-lg font-extrabold text-neutral-900 dark:text-neutral-100">
                      QS. {readerMeta?.englishName ?? `Surah ${readerSurah}`} : {tafsirAyah}
                    </h2>
                    <button
                      onClick={closeAyahMenu}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-700 hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/5"
                      aria-label="Tutup"
                    >
                      <Icon name="close" className="h-5 w-5" />
                    </button>
                  </div>
                  <p className={`mushaf text-right leading-loose text-neutral-900 dark:text-neutral-100 ${fontSizeClass}`}>
                    {arabicLines[tafsirAyah - 1] ?? ""}
                  </p>
                  <div className="mt-4 border-t border-black/5 pt-3 dark:border-white/10">
                    <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                      Terjemahan — Kemenag RI
                    </p>
                    <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {transLines[tafsirAyah - 1] ?? "Terjemahan belum dimuat."}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-black/5 pt-3 dark:border-white/10">
                    <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                      Tafsir
                    </p>
                    {tafsirLoading ? (
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">Memuat tafsir…</p>
                    ) : tafsirError ? (
                      <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                        Tafsir tidak bisa dimuat (periksa koneksi internet). Terjemahan di atas
                        tetap bisa dibaca.
                      </p>
                    ) : (
                      <p className="whitespace-pre-line text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {tafsirText}
                      </p>
                    )}
                    <p className="mt-3 text-[11px] leading-relaxed text-neutral-400 dark:text-neutral-500">
                      Sumber tafsir: {TAFSIR_SOURCE_LABEL}. Tafsir berbahasa Indonesia belum
                      tersedia di API yang bisa dijangkau aplikasi ini.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="mb-1 flex items-center gap-1">
                    <h2 className="flex-1 text-lg font-extrabold text-neutral-900 dark:text-neutral-100">
                      QS. {readerMeta?.englishName ?? `Surah ${readerSurah}`} : {ayahMenu}
                    </h2>
                    <button
                      onClick={closeAyahMenu}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-700 hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/5"
                      aria-label="Tutup"
                    >
                      <Icon name="close" className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="flex flex-col">
                    {[
                      {
                        key: "tafsir",
                        icon: "book-open" as const,
                        label: "Lihat Tafsir / Terjemah",
                        chip: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                        onClick: () => {
                          const n = ayahMenu;
                          setAyahMenu(null);
                          setTafsirAyah(n);
                        },
                      },
                      {
                        key: "salin",
                        icon: "copy" as const,
                        label: "Salin Ayat",
                        chip: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
                        onClick: () => ayahMenu != null && void copyAyah(ayahMenu),
                      },
                      {
                        key: "bagikan",
                        icon: "share" as const,
                        label: "Bagikan Ayat",
                        chip: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
                        onClick: () => ayahMenu != null && void shareAyah(ayahMenu),
                      },
                      {
                        key: "penanda",
                        icon: "bookmark" as const,
                        label:
                          ayahMenu != null && readerSurah != null && isBookmarked(readerSurah, ayahMenu)
                            ? "Hapus dari Penanda"
                            : "Tambah ke Penanda",
                        chip: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
                        onClick: () => ayahMenu != null && toggleBookmark(ayahMenu),
                      },
                      {
                        key: "terakhir",
                        icon: "calendar" as const,
                        label: "Tandai Terakhir Dibaca",
                        chip: "bg-red-500/10 text-red-600 dark:text-red-400",
                        onClick: () => {
                          if (ayahMenu == null) return;
                          markAyah(ayahMenu);
                          closeAyahMenu();
                          showToast("Ditandai sebagai terakhir dibaca");
                        },
                      },
                      {
                        key: "lompat",
                        icon: "refresh" as const,
                        label: "Lompat ke Ayat / Audio",
                        chip: "bg-neutral-500/10 text-neutral-600 dark:text-neutral-300",
                        onClick: () => ayahMenu != null && jumpAndPlay(ayahMenu),
                      },
                    ].map((row) => (
                      <button
                        key={row.key}
                        onClick={row.onClick}
                        className="flex items-center gap-3 rounded-2xl px-2 py-3 text-left hover:bg-black/5 dark:hover:bg-white/5"
                      >
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${row.chip}`}>
                          <Icon name={row.icon} className="h-5 w-5" />
                        </span>
                        <span className="flex-1 text-[15px] font-bold text-neutral-900 dark:text-neutral-100">
                          {row.label}
                        </span>
                        {row.key === "penanda" &&
                          ayahMenu != null &&
                          readerSurah != null &&
                          isBookmarked(readerSurah, ayahMenu) && (
                            <Icon name="check" className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                          )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Lembar daftar Penanda */}
        {bookmarksOpen && (
          <div
            className="fixed inset-0 z-[110] flex items-end justify-center sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-label="Penanda"
          >
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setBookmarksOpen(false)}
              aria-hidden
            />
            <div className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white px-5 pb-6 pt-3 shadow-2xl dark:bg-[#171717] sm:rounded-3xl">
              <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-black/15 dark:bg-white/20" aria-hidden />
              <div className="mb-3 flex items-center gap-1">
                <h2 className="flex-1 text-lg font-extrabold text-neutral-900 dark:text-neutral-100">
                  Penanda
                </h2>
                <button
                  onClick={() => setBookmarksOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-700 hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/5"
                  aria-label="Tutup"
                >
                  <Icon name="close" className="h-5 w-5" />
                </button>
              </div>
              {lastRead && (
                <button
                  onClick={() => {
                    setBookmarksOpen(false);
                    openReader(lastRead.surahNo);
                    setPendingJump({ surahNo: lastRead.surahNo, ayah: lastRead.ayah });
                  }}
                  className="mb-2 flex w-full items-center justify-between rounded-2xl bg-[#0A0A0A] px-4 py-3 text-left text-white"
                >
                  <span>
                    <span className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#D4AF37]">
                      Terakhir Dibaca
                    </span>
                    <span className="mt-0.5 block text-sm font-extrabold">
                      QS. {lastRead.surahName} : {lastRead.ayah}
                    </span>
                  </span>
                  <span className="text-xs font-bold text-white/70">Lanjutkan</span>
                </button>
              )}
              {bookmarks.length === 0 ? (
                <p className="py-4 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                  Belum ada penanda. Ketuk sebuah ayat lalu pilih &ldquo;Tambah ke Penanda&rdquo;
                  untuk menyimpannya di sini.
                </p>
              ) : (
                <div className="flex flex-col gap-2">
                  {bookmarks.map((b) => (
                    <div
                      key={`${b.surahNo}:${b.ayah}`}
                      className="flex items-center gap-2 rounded-2xl bg-[#F5F5F4] px-4 py-3 ring-1 ring-black/5 dark:bg-white/5 dark:ring-white/10"
                    >
                      <button
                        onClick={() => {
                          setBookmarksOpen(false);
                          openReader(b.surahNo);
                          setPendingJump({ surahNo: b.surahNo, ayah: b.ayah });
                        }}
                        className="min-w-0 flex-1 text-left"
                      >
                        <span className="block truncate text-sm font-extrabold text-neutral-900 dark:text-neutral-100">
                          QS. {b.surahName} : {b.ayah}
                        </span>
                        <span className="block text-xs text-neutral-500 dark:text-neutral-400">
                          {new Date(b.at).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </button>
                      <button
                        onClick={() => removeBookmark(b.surahNo, b.ayah)}
                        className="shrink-0 text-sm font-bold text-red-500 dark:text-red-400"
                      >
                        Hapus
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Toast kecil (salin / bagikan / penanda) */}
        {toast != null && (
          <div className="fixed bottom-20 left-1/2 z-[120] -translate-x-1/2 rounded-full bg-[#0A0A0A] px-4 py-2 text-sm font-bold text-white shadow-lg dark:bg-[#D4AF37] dark:text-[#0A0A0A]">
            {toast}
          </div>
        )}
      </div>
    );
  }

  // ================= DAFTAR SURAH =================
  return (
    <div>
      {/* Header halaman ngaji */}
      <div className="mb-3 flex items-center gap-1">
        <Link href="/quran" className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/5" aria-label="Kembali">
          <Icon name="arrow-left" className="h-5 w-5" />
        </Link>
        <h1 className="flex-1 text-xl font-bold text-neutral-900 dark:text-neutral-100">Al-Qur&apos;an</h1>
        <button
          onClick={() => setSearchOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/5"
          aria-label="Cari surah"
        >
          <Icon name="search" className="h-5 w-5" />
        </button>
        <button
          onClick={() => lastRead && openReader(lastRead.surahNo)}
          disabled={!lastRead}
          className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 hover:bg-black/5 disabled:opacity-30 dark:text-neutral-200 dark:hover:bg-white/5"
          aria-label="Terakhir dibaca"
        >
          <Icon name="bookmark" className="h-5 w-5" />
        </button>
      </div>

      {/* Tab Sura / Page / Juz / Hizb */}
      <div className="mb-3 flex gap-2">
        {(["sura", "page", "juz", "hizb"] as const).map((t) => (
          <Chip key={t} active={tab === t} onClick={() => setTab(t)}>
            {t === "sura" ? "Sura" : t === "page" ? "Page" : t === "juz" ? "Juz" : "Hizb"}
          </Chip>
        ))}
      </div>

      {/* Pencarian */}
      {searchOpen && tab === "sura" && (
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari surah… (nama Latin, Arab, atau nomor)"
          className="mb-3 w-full rounded-2xl bg-white px-4 py-3 text-sm font-semibold ring-1 ring-black/10 outline-none focus:ring-2 focus:ring-[#0A0A0A] dark:bg-[#171717] dark:ring-white/15"
          autoFocus
        />
      )}

      {/* Kartu Terakhir Dibaca */}
      {tab === "sura" && (
        lastRead ? (
          <button onClick={() => openReader(lastRead.surahNo)} className="mb-3 block w-full rounded-2xl bg-[#0A0A0A] p-4 text-left text-white shadow-md">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#D4AF37]">
              Terakhir Dibaca
            </p>
            <p className="mt-1.5 text-lg font-extrabold">
              {lastRead.surahNo}. {lastRead.surahName}
            </p>
            <p className="text-sm text-white/70">
              Ayat {lastRead.ayah} · Juz {juzOfSurah(lastRead.surahNo)} · Ketuk untuk melanjutkan
            </p>
          </button>
        ) : (
          <button onClick={() => openReader(78)} className="mb-3 block w-full rounded-2xl bg-[#0A0A0A] p-4 text-left text-white shadow-md">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#D4AF37]">
              Terakhir Dibaca
            </p>
            <p className="mt-1.5 text-lg font-extrabold">Belum ada yang dibaca</p>
            <p className="text-sm text-white/70">
              Mulai membaca Juz 30 — ketuk untuk membuka An-Naba (78)
            </p>
          </button>
        )
      )}

      {/* Tab Sura: daftar surah */}
      {tab === "sura" && (
        <>
          {juzFilter != null && (
            <button
              onClick={() => setJuzFilter(null)}
              className="mb-3 flex items-center gap-1 rounded-full bg-[#0A0A0A] px-3 py-1.5 text-xs font-bold text-white dark:bg-[#D4AF37] dark:text-[#0A0A0A]"
            >
              Juz {juzFilter} <Icon name="close" className="h-3.5 w-3.5" />
            </button>
          )}
          {surahs === null ? (
            <p className="py-8 text-center text-sm text-neutral-500 dark:text-neutral-400">
              Memuat daftar surah…
            </p>
          ) : filteredSurahs.length === 0 ? (
            <p className="py-8 text-center text-sm text-neutral-500 dark:text-neutral-400">
              Tidak ditemukan. Coba kata kunci lain.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {filteredSurahs.map((s) => (
                <button key={s.number} onClick={() => openReader(s.number)} className="w-full text-left">
                  <Card className="flex items-center gap-3 !py-3">
                    <StarBadge no={s.number} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-extrabold text-neutral-900 dark:text-neutral-100">
                        {s.englishName}
                      </span>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                        {s.revelationType === "Meccan" ? "Mekah" : "Madinah"} · {s.numberOfAyahs} ayat
                      </span>
                    </span>
                    <span className="arabic shrink-0 text-2xl leading-none text-[#0B3D39] dark:text-[#D4AF37]">
                      {s.name}
                    </span>
                  </Card>
                </button>
              ))}
            </div>
          )}
          {listError && (
            <p className="mt-3 text-center text-xs text-neutral-400 dark:text-neutral-500">
              Daftar lengkap tidak bisa dimuat (offline) — menampilkan surah Juz 30 yang tersimpan
              di aplikasi.
            </p>
          )}
        </>
      )}

      {/* Tab Page: lompat ke halaman mushaf */}
      {tab === "page" && (
        <div className="flex flex-col gap-3">
          <Card>
            <p className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
              Buka halaman mushaf (1–604)
            </p>
            <div className="mt-3 flex gap-2">
              <input
                type="number"
                min={1}
                max={604}
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value)}
                placeholder="Nomor halaman"
                className="flex-1 rounded-2xl bg-[#F5F5F4] px-4 py-2.5 text-sm font-bold ring-1 ring-black/10 outline-none dark:bg-white/5 dark:ring-white/15"
                aria-label="Nomor halaman mushaf"
              />
              <button
                onClick={() => {
                  const p = Number(pageInput);
                  if (p < 1 || p > 604) return;
                  const juz = juzForPage(p);
                  const [startSurah] = surahsInJuz(juz);
                  setPageInfo({ page: p, juz, surah: startSurah });
                }}
                className="rounded-2xl bg-[#0A0A0A] px-4 py-2.5 text-sm font-bold text-white dark:bg-[#D4AF37] dark:text-[#0A0A0A]"
              >
                Buka
              </button>
            </div>
            {pageInfo && (
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                Halaman {pageInfo.page} berada di <b>Juz {pageInfo.juz}</b> — dimulai dari surah{" "}
                {surahs?.find((s) => s.number === pageInfo.surah)?.englishName ?? `no. ${pageInfo.surah}`}.
              </p>
            )}
            {pageInfo && (
              <button
                onClick={() => openReader(pageInfo.surah)}
                className="mt-3 w-full rounded-2xl bg-[#0A0A0A] py-2.5 text-sm font-bold text-white dark:bg-[#D4AF37] dark:text-[#0A0A0A]"
              >
                Baca surah awal Juz {pageInfo.juz}
              </button>
            )}
          </Card>
          <div className="flex flex-col gap-2">
            {Array.from({ length: 30 }, (_, i) => i + 1).map((j) => {
              const [ps, pe] = pageRangeOfJuz(j);
              const [ss] = surahsInJuz(j);
              return (
                <button key={j} onClick={() => openReader(ss)} className="w-full text-left">
                  <Card className="flex items-center justify-between !py-3">
                    <span className="text-sm font-extrabold text-neutral-900 dark:text-neutral-100">
                      Juz {j}
                    </span>
                    <span className="text-xs font-bold text-neutral-400 dark:text-neutral-500">
                      Halaman {ps}–{pe}
                    </span>
                  </Card>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab Juz: daftar 30 juz */}
      {tab === "juz" && (
        <div className="flex flex-col gap-2">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((j) => {
            const [ss, se] = surahsInJuz(j);
            const [ps, pe] = pageRangeOfJuz(j);
            const startName = surahs?.find((s) => s.number === ss)?.englishName ?? `Surah ${ss}`;
            return (
              <button
                key={j}
                onClick={() => {
                  setJuzFilter(j);
                  setTab("sura");
                }}
                className="w-full text-left"
              >
                <Card className="flex items-center justify-between !py-3">
                  <span>
                    <span className="block text-sm font-extrabold text-neutral-900 dark:text-neutral-100">
                      Juz {j}
                    </span>
                    <span className="block text-xs text-neutral-500 dark:text-neutral-400">
                      Mulai: {startName} · {ss === se ? "1 surah" : `${se - ss + 1} surah`}
                    </span>
                  </span>
                  <span className="flex items-center gap-1 text-xs font-bold text-neutral-400 dark:text-neutral-500">
                    Hal. {ps}–{pe} <Icon name="chevron-right" className="h-4 w-4" />
                  </span>
                </Card>
              </button>
            );
          })}
        </div>
      )}

      {/* Tab Hizb: daftar 60 hizb */}
      {tab === "hizb" && (
        <div className="flex flex-col gap-2">
          {Array.from({ length: 60 }, (_, i) => i + 1).map((hz) => {
            const juz = Math.ceil(hz / 2);
            const [ps, pe] = pageRangeOfJuz(juz);
            const mid = Math.floor((ps + pe) / 2);
            const [hs, he] = hz % 2 === 1 ? [ps, mid] : [mid + 1, pe];
            return (
              <button
                key={hz}
                onClick={() => {
                  setJuzFilter(juz);
                  setTab("sura");
                }}
                className="w-full text-left"
              >
                <Card className="flex items-center justify-between !py-3">
                  <span>
                    <span className="block text-sm font-extrabold text-neutral-900 dark:text-neutral-100">
                      Hizb {hz}
                    </span>
                    <span className="block text-xs text-neutral-500 dark:text-neutral-400">
                      Juz {juz}
                    </span>
                  </span>
                  <span className="flex items-center gap-1 text-xs font-bold text-neutral-400 dark:text-neutral-500">
                    Hal. {hs}–{he} <Icon name="chevron-right" className="h-4 w-4" />
                  </span>
                </Card>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ---------- Khatam Planner ----------
export function KhatamPage() {
  const [currentPage, setCurrentPage] = useState(0);
  const [targetDate, setTargetDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().slice(0, 10);
  });
  const TOTAL = 604;
  const daysLeft = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const target = new Date(targetDate + "T00:00:00");
    return Math.max(1, Math.ceil((target.getTime() - now.getTime()) / 86400000));
  }, [targetDate]);
  const remaining = Math.max(0, TOTAL - currentPage);
  const perDay = Math.ceil(remaining / daysLeft);
  return (
    <div>
      <PageHeader title="Khatam Planner" subtitle="Rencana khatam Al-Qur'an (mushaf 604 halaman)" backHref="/quran" />
      <Card className="flex flex-col gap-4">
        <label className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
          Halaman terakhir yang sudah dibaca (0–604)
          <input
            type="number"
            min={0}
            max={604}
            value={currentPage}
            onChange={(e) => setCurrentPage(Math.min(604, Math.max(0, Number(e.target.value) || 0)))}
            className="mt-1 w-full rounded-2xl bg-[#F5F5F4] px-4 py-3 text-base font-bold ring-1 ring-black/10 outline-none dark:bg-white/5 dark:ring-white/15"
          />
        </label>
        <label className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
          Target selesai (tanggal)
          <input
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="mt-1 w-full rounded-2xl bg-[#F5F5F4] px-4 py-3 text-base font-bold ring-1 ring-black/10 outline-none dark:bg-white/5 dark:ring-white/15"
          />
        </label>
        <div className="rounded-2xl bg-[#0A0A0A] p-4 text-center text-white">
          <p className="text-sm text-white/70">Agar khatam tepat waktu, baca setiap hari:</p>
          <p className="text-4xl font-extrabold text-[#D4AF37]">{perDay} halaman/hari</p>
          <p className="text-xs text-white/70">
            Sisa {remaining} halaman · {daysLeft} hari lagi
          </p>
        </div>
        <div>
          <ProgressBar value={currentPage} max={TOTAL} />
          <p className="mt-1 text-center text-xs text-neutral-500 dark:text-neutral-400">
            {currentPage}/{TOTAL} halaman ({Math.round((currentPage / TOTAL) * 100)}%)
          </p>
        </div>
      </Card>
    </div>
  );
}

// ---------- Kelompok Mengaji ----------
export function KelompokPage() {
  const { progress, addGroup, removeGroup } = useProgress();
  const [name, setName] = useState("");
  return (
    <div>
      <PageHeader title="Kelompok Mengaji" subtitle="Daftar kelompok mengajimu (tersimpan di perangkat)" backHref="/quran" />
      <Card>
        <div className="flex gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama kelompok… (mis. Majelis Al-Ikhlas)"
            className="flex-1 rounded-2xl bg-[#F5F5F4] px-4 py-3 text-sm font-semibold ring-1 ring-black/10 outline-none dark:bg-white/5 dark:ring-white/15"
          />
          <button
            onClick={() => {
              if (name.trim()) {
                addGroup(name.trim());
                setName("");
              }
            }}
            className="rounded-2xl bg-[#0A0A0A] px-4 py-3 text-sm font-bold text-white dark:bg-[#D4AF37] dark:text-[#0A0A0A]"
          >
            Tambah
          </button>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          {progress.groups.length === 0 && (
            <p className="text-sm text-neutral-500 dark:text-neutral-400">Belum ada kelompok. Tambahkan kelompok mengajimu di atas.</p>
          )}
          {progress.groups.map((g) => (
            <div key={g} className="flex items-center justify-between rounded-2xl bg-[#F5F5F4] px-4 py-3 ring-1 ring-black/5 dark:bg-white/5 dark:ring-white/10">
              <span className="flex items-center gap-2 text-sm font-bold text-neutral-900 dark:text-neutral-100">
                <Icon name="users" className="h-4 w-4 text-[#0B3D39] dark:text-[#D4AF37]" /> {g}
              </span>
              <button onClick={() => removeGroup(g)} className="text-sm font-bold text-red-500 dark:text-red-400">
                Hapus
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ---------- Video Quotes Ayat ----------
export function VideoPage() {
  return (
    <div>
      <PageHeader title="Video Quotes Ayat" subtitle="Ayat pendek + video murottal ABEE MotionVerse" backHref="/quran" />
      <div className="flex flex-col gap-3">
        {JUZ30_SURAHS.filter((s) => s.video).map((s) => (
          <Card key={s.no}>
            <p className="text-sm font-extrabold text-neutral-900 dark:text-neutral-100">
              QS. {s.name} ({s.no})
            </p>
            <p className="mushaf mt-1 text-right text-xl leading-loose text-neutral-700 dark:text-neutral-300">{normalizeArabicText(s.arabic[0])}</p>
            <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">{s.translation[0]}</p>
            <a
              href={s.video}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-[#0A0A0A] py-2.5 text-sm font-bold text-white dark:bg-[#D4AF37] dark:text-[#0A0A0A]"
            >
              <Icon name="play" className="h-4 w-4" /> Tonton di YouTube — ABEE MotionVerse
            </a>
          </Card>
        ))}
        <Card>
          <p className="text-sm font-bold text-neutral-900 dark:text-neutral-100">Video lainnya</p>
          <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            Video murottal dan doa lainnya ada di channel YouTube{" "}
            <a className="font-bold text-[#0B3D39] dark:text-[#D4AF37]" href="https://www.youtube.com/@abeemotionverse" target="_blank" rel="noreferrer">
              @abeemotionverse
            </a>
            .
          </p>
        </Card>
      </div>
    </div>
  );
}
