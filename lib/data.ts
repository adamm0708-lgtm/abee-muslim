// Konten statis aplikasi. Semua teks Arab dan terjemahan adalah teks yang
// sudah dikenal luas (doa harian, dzikir, surah Juz 30). Tidak ada ayat yang
// dikarang — untuk surah di luar daftar ini, aplikasi mengambil dari
// AlQuran Cloud API saat runtime (lihat app/quran/baca).
//
// Katalog doa lengkap (187 doa, 12 kategori) ada di lib/doa-katalog/ —
// diverifikasi ke sunnah.com, quran.com, NU Online, Al-Adzkar (lihat
// lib/doa-katalog/RINGKASAN.md). Bentuk `Dua` di sini sama persis dengan
// lib/doa-katalog/dua-type.ts.

import { DUAS_SEHARI_HARI } from "./doa-katalog/sehari-hari";
import { DUAS_IBADAH } from "./doa-katalog/ibadah";
import { DUAS_BULAN_HARI } from "./doa-katalog/bulan-hari";
import { DUAS_KELUARGA } from "./doa-katalog/keluarga";
import { DUAS_TRADISI } from "./doa-katalog/tradisi";
import { DUAS_SAKIT } from "./doa-katalog/sakit";
import { DUAS_KEMATIAN } from "./doa-katalog/kematian";
import { DUAS_REZEKI } from "./doa-katalog/rezeki";
import { DUAS_PERLINDUNGAN } from "./doa-katalog/perlindungan";
import { DUAS_HATI } from "./doa-katalog/hati";
import { DUAS_PERJALANAN } from "./doa-katalog/perjalanan";
import { DUAS_AKHIRAT } from "./doa-katalog/akhirat";

export type Dua = {
  id: string;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  source: string;
  category: string;
  status: string; // "Shahih" | "Hasan" | "Dhaif" | "Doa umum"
  note: string; // keterangan: kapan & bagaimana dibaca, plus kejujuran status
};

/** 12 kategori doa (urutan tampil di halaman Doa Harian). */
export const DUA_CATEGORIES: { slug: string; label: string }[] = [
  { slug: "sehari-hari", label: "Doa Sehari-hari" },
  { slug: "ibadah", label: "Doa Ibadah & Salat" },
  { slug: "bulan-hari", label: "Doa Bulan & Hari Tertentu" },
  { slug: "keluarga", label: "Doa Keluarga" },
  { slug: "tradisi", label: "Doa Tradisi & Acara" },
  { slug: "sakit", label: "Doa Sakit & Kesehatan" },
  { slug: "kematian", label: "Doa Kematian & Jenazah" },
  { slug: "rezeki", label: "Doa Rezeki & Usaha" },
  { slug: "perlindungan", label: "Doa Perlindungan" },
  { slug: "hati", label: "Doa Hati & Akhlak" },
  { slug: "perjalanan", label: "Doa Perjalanan & Haji Umrah" },
  { slug: "akhirat", label: "Doa Dunia & Akhirat" },
];

export type IconName =
  | "hands"
  | "beads"
  | "mosque"
  | "moon"
  | "calendar"
  | "droplet"
  | "leaf"
  | "flame"
  | "pin"
  | "compass"
  | "check"
  | "star"
  | "book"
  | "book-open"
  | "headphones"
  | "target"
  | "users"
  | "play"
  | "home"
  | "search"
  | "settings"
  | "menu"
  | "close"
  | "maximize"
  | "minimize"
  | "chevron-right"
  | "arrow-left"
  | "clock"
  | "quote"
  | "bookmark"
  | "audio"
  | "eye"
  | "list"
  | "cap"
  | "trophy"
  | "medal"
  | "sun"
  | "half"
  | "copy"
  | "share"
  | "refresh"
  | "alif";

export type MenuEntry = { slug: string; label: string; icon: IconName };

export const IBADAH_MENU: MenuEntry[] = [
  { slug: "doa", label: "Doa Harian", icon: "hands" },
  { slug: "yasin-tahlil", label: "Yasin & Tahlil", icon: "quote" },
  { slug: "tasbih", label: "Tasbih Digital", icon: "beads" },
  { slug: "jadwal", label: "Jadwal Shalat", icon: "mosque" },
  { slug: "ramadhan", label: "Road to Ramadhan", icon: "moon" },
  { slug: "kalender", label: "Kalender Hijriyah", icon: "calendar" },
  { slug: "shalat-wudhu", label: "Belajar Shalat & Wudhu", icon: "droplet" },
  { slug: "dzikir", label: "Dzikir Harian", icon: "leaf" },
  { slug: "dzikir-wirid", label: "Dzikir dan Wirid", icon: "book" },
  { slug: "tahlil", label: "Tahlil & Doa", icon: "flame" },
  { slug: "ahli-kubur", label: "Ahli Kubur", icon: "users" },
  { slug: "masjid", label: "Masjid Terdekat", icon: "pin" },
  { slug: "kiblat", label: "Arah Kiblat", icon: "compass" },
  { slug: "amal", label: "Amal Harian", icon: "check" },
  { slug: "asmaul-husna", label: "Asmaul Husna", icon: "star" },
];

export const QURAN_MENU: MenuEntry[] = [
  { slug: "hafalan", label: "Hafalan Juz 30", icon: "book" },
  { slug: "hijaiyah", label: "Huruf Hijaiyah", icon: "alif" },
  { slug: "qari", label: "Suara & Qari", icon: "headphones" },
  { slug: "baca", label: "Baca Al-Qur'an", icon: "book-open" },
  { slug: "khatam", label: "Khatam Planner", icon: "target" },
  { slug: "kelompok", label: "Kelompok Mengaji", icon: "users" },
  { slug: "video", label: "Video Quotes Ayat", icon: "play" },
  { slug: "pilihan", label: "Surat Pilihan", icon: "bookmark" },
];

// ---------- Surat Pilihan (menu baru, Adam 2026-11-20) ----------

export type SuratPilihanEntry = {
  slug: string;
  label: string;
  arabic: string;
  desc: string;
  surah?: number; // buka langsung surah ini di Baca Al-Qur'an
  juz?: number; // buka daftar surah juz ini
};

export const SURAT_PILIHAN: SuratPilihanEntry[] = [
  { slug: "juz-amma", label: "Juz Amma", arabic: "جُزْء عَمَّ", desc: "Juz 30 · 37 surah", juz: 30 },
  { slug: "al-mulk", label: "Al-Mulk", arabic: "المُلْكِ", desc: "Surah 67 · 30 ayat · Makkiyah", surah: 67 },
  { slug: "ar-rahman", label: "Ar-Rahman", arabic: "الرَّحْمَٰن", desc: "Surah 55 · 78 ayat · Madaniyah", surah: 55 },
  { slug: "al-waqiah", label: "Al-Waqi'ah", arabic: "الوَاقِعَةِ", desc: "Surah 56 · 96 ayat · Makkiyah", surah: 56 },
  { slug: "al-kahf", label: "Al-Kahf", arabic: "الكَهْفِ", desc: "Surah 18 · 110 ayat · Makkiyah", surah: 18 },
];

// Daftar 37 surah Juz 30 (nama + jumlah ayat dari AlQuran Cloud API,
// nama Arab dinormalisasi ke sukun biasa seperti data aplikasi lainnya).
export type JuzSurahShort = { no: number; name: string; arabicName: string; ayahs: number };

export const JUZ30_LIST: JuzSurahShort[] = [
  { no: 78, name: "An-Naba'", arabicName: "النَّبَإِ", ayahs: 40 },
  { no: 79, name: "An-Nazi'at", arabicName: "النَّازِعَاتِ", ayahs: 46 },
  { no: 80, name: "'Abasa", arabicName: "عَبَسَ", ayahs: 42 },
  { no: 81, name: "At-Takwir", arabicName: "التَّكْوِيرِ", ayahs: 29 },
  { no: 82, name: "Al-Infitar", arabicName: "الانفِطَارِ", ayahs: 19 },
  { no: 83, name: "Al-Mutaffifin", arabicName: "المُطَفِّفِينَ", ayahs: 36 },
  { no: 84, name: "Al-Insyiqaq", arabicName: "الانشِقَاقِ", ayahs: 25 },
  { no: 85, name: "Al-Buruj", arabicName: "البُرُوجِ", ayahs: 22 },
  { no: 86, name: "At-Tariq", arabicName: "الطَّارِقِ", ayahs: 17 },
  { no: 87, name: "Al-A'la", arabicName: "الأَعْلَىٰ", ayahs: 19 },
  { no: 88, name: "Al-Gasyiyah", arabicName: "الغَاشِيَةِ", ayahs: 26 },
  { no: 89, name: "Al-Fajr", arabicName: "الفَجْرِ", ayahs: 30 },
  { no: 90, name: "Al-Balad", arabicName: "البَلَدِ", ayahs: 20 },
  { no: 91, name: "Asy-Syams", arabicName: "الشَّمْسِ", ayahs: 15 },
  { no: 92, name: "Al-Lail", arabicName: "اللَّيْلِ", ayahs: 21 },
  { no: 93, name: "Ad-Duha", arabicName: "الضُّحَىٰ", ayahs: 11 },
  { no: 94, name: "Asy-Syarh", arabicName: "الشَّرْحِ", ayahs: 8 },
  { no: 95, name: "At-Tin", arabicName: "التِّينِ", ayahs: 8 },
  { no: 96, name: "Al-'Alaq", arabicName: "العَلَقِ", ayahs: 19 },
  { no: 97, name: "Al-Qadr", arabicName: "القَدْرِ", ayahs: 5 },
  { no: 98, name: "Al-Bayyinah", arabicName: "البَيِّنَةِ", ayahs: 8 },
  { no: 99, name: "Az-Zalzalah", arabicName: "الزَّلْزَلَةِ", ayahs: 8 },
  { no: 100, name: "Al-'Adiyat", arabicName: "العَادِيَاتِ", ayahs: 11 },
  { no: 101, name: "Al-Qari'ah", arabicName: "القَارِعَةِ", ayahs: 11 },
  { no: 102, name: "At-Takasur", arabicName: "التَّكَاثُرِ", ayahs: 8 },
  { no: 103, name: "Al-'Ashr", arabicName: "العَصْرِ", ayahs: 3 },
  { no: 104, name: "Al-Humazah", arabicName: "الهُمَزَةِ", ayahs: 9 },
  { no: 105, name: "Al-Fil", arabicName: "الفِيلِ", ayahs: 5 },
  { no: 106, name: "Quraisy", arabicName: "قُرَيْشٍ", ayahs: 4 },
  { no: 107, name: "Al-Ma'un", arabicName: "المَاعُونِ", ayahs: 7 },
  { no: 108, name: "Al-Kautsar", arabicName: "الكَوْثَرِ", ayahs: 3 },
  { no: 109, name: "Al-Kafirun", arabicName: "الكَافِرُونَ", ayahs: 6 },
  { no: 110, name: "An-Nasr", arabicName: "النَّصْرِ", ayahs: 3 },
  { no: 111, name: "Al-Lahab", arabicName: "المَسَدِ", ayahs: 5 },
  { no: 112, name: "Al-Ikhlas", arabicName: "الإِخْلَاصِ", ayahs: 4 },
  { no: 113, name: "Al-Falaq", arabicName: "الفَلَقِ", ayahs: 5 },
  { no: 114, name: "An-Nas", arabicName: "النَّاسِ", ayahs: 6 },
];

export const DUAS: Dua[] = [
  {
    id: "bangun-tidur",
    title: "Doa Bangun Tidur",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    latin: "Alhamdulillaahil ladzii ahyaanaa ba'da maa amaatanaa wa ilaihin nusyuur.",
    translation:
      "Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan kami, dan kepada-Nya kami dibangkitkan.",
    source: "HR. Bukhari dan Muslim",
    category: "sehari-hari",
    status: "Shahih",
    note: "Dibaca begitu bangun tidur.",
  },
  {
    id: "keluar-rumah",
    title: "Doa Keluar Rumah",
    arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    latin: "Bismillaahi tawakkaltu 'alallaah, laa haula wa laa quwwata illaa billaah.",
    translation:
      "Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan kecuali dengan pertolongan Allah.",
    source: "HR. Abu Dawud 5095, Tirmidzi 3426",
    category: "sehari-hari",
    status: "Shahih",
    note: "Dibaca saat keluar rumah.",
  },
  {
    id: "setelah-wudhu",
    title: "Doa Setelah Wudhu",
    arabic:
      "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ",
    latin:
      "Asyhadu an laa ilaaha illallaah wahdahu laa syariika lah, wa asyhadu anna Muhammadan 'abduhu wa rasuuluh. Allaahummaj'alnii minat tawwaabiina waj'alnii minal mutathahhiriin.",
    translation:
      "Aku bersaksi bahwa tidak ada Tuhan selain Allah Yang Maha Esa, tiada sekutu bagi-Nya, dan aku bersaksi bahwa Muhammad adalah hamba dan utusan-Nya. Ya Allah, jadikanlah aku termasuk orang-orang yang bertaubat dan jadikanlah aku termasuk orang-orang yang bersuci.",
    source: "HR. Muslim 234, Tirmidzi 55",
    category: "sehari-hari",
    status: "Shahih",
    note: "Dibaca setelah selesai berwudhu.",
  },
  {
    id: "qunut-subuh",
    title: "Doa Qunut Subuh",
    arabic:
      "اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ، فَلَكَ الْحَمْدُ عَلَى مَا قَضَيْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ، وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ",
    latin:
      "Allahummahdini fiman hadait, wa 'afini fiman 'afait, wa tawallani fiman tawallait, wa barik li fima a'thait, wa qini syarra ma qadhait, fa innaka taqdhi wa la yuqdha 'alaik, wa innahu la yadzillu man walait, wa la ya'izzu man 'adait, tabarakta rabbana wa ta'alait, fa lakal hamdu 'ala ma qadhait, wa astaghfiruka wa atubu ilaik, wa shallallahu 'ala sayyidina Muhammadin nabiyyil ummiyyi wa 'ala alihi wa shahbihi wa sallam.",
    translation:
      "Ya Allah, berilah aku petunjuk sebagaimana orang-orang yang telah Engkau beri petunjuk. Berilah aku kesehatan sebagaimana orang-orang yang telah Engkau beri kesehatan. Pimpinlah aku sebagaimana orang-orang yang telah Engkau pimpin. Berkahilah apa yang telah Engkau berikan kepadaku. Lindungilah aku dari keburukan yang telah Engkau tetapkan. Sungguh Engkau yang memutuskan dan tidak diputuskan atas-Mu. Tidak hina orang yang Engkau pimpin, dan tidak mulia orang yang Engkau musuhi. Maha Suci Engkau, Tuhan kami, dan Maha Tinggi. Segala puji bagi-Mu atas apa yang telah Engkau tetapkan. Aku memohon ampun dan bertaubat kepada-Mu. Semoga shalawat dan salam tercurah kepada Nabi Muhammad, nabi yang ummi, beserta keluarga dan sahabatnya.",
    source: "NU Online (Al-Adzkar Imam An-Nawawi); HR. Abu Dawud, Tirmidzi",
    category: "ibadah",
    status: "Hasan",
    note: "Dibaca di rakaat kedua salat Subuh. Bagian akhir (istighfar + shalawat) adalah tambahan mazhab Syafi'i yang biasa dibaca di Indonesia.",
  },
  {
    id: "sebelum-makan",
    title: "Doa Sebelum Makan",
    arabic: "بِسْمِ اللَّهِ",
    latin: "Bismillaah.",
    translation: "Dengan nama Allah.",
    source: "HR. Tirmidzi 1858, Abu Dawud 3767",
    category: "sehari-hari",
    status: "Shahih",
    note: "Cukup membaca 'Bismillah' sebelum makan. Lafaz 'Bismillahi wa 'ala barakatillah' yang sebelumnya tercantum di aplikasi ini TIDAK ditemukan dalam kitab hadis — yang ada di Mustadrak Al-Hakim adalah 'Bismillahi wa barakatillah' (tanpa 'alaa). Bila lupa di awal: 'Bismillahi fi awwalihi wa akhirihi'.",
  },
  {
    id: "sebelum-tidur",
    title: "Doa Sebelum Tidur",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    latin: "Bismika Allaahumma amuutu wa ahyaa.",
    translation: "Dengan nama-Mu ya Allah, aku mati dan aku hidup.",
    source: "HR. Bukhari",
    category: "sehari-hari",
    status: "Shahih",
    note: "Dibaca sebelum tidur.",
  },
  {
    id: "masuk-masjid",
    title: "Doa Masuk Masjid",
    arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    latin: "Allaahummaftah lii abwaaba rahmatik.",
    translation: "Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.",
    source: "HR. Muslim",
    category: "sehari-hari",
    status: "Shahih",
    note: "Dibaca saat masuk masjid, mendahulukan kaki kanan.",
  },
  // --- Katalog lengkap (187 doa, 12 kategori) ---
  ...DUAS_SEHARI_HARI,
  ...DUAS_IBADAH,
  ...DUAS_BULAN_HARI,
  ...DUAS_KELUARGA,
  ...DUAS_TRADISI,
  ...DUAS_SAKIT,
  ...DUAS_KEMATIAN,
  ...DUAS_REZEKI,
  ...DUAS_PERLINDUNGAN,
  ...DUAS_HATI,
  ...DUAS_PERJALANAN,
  ...DUAS_AKHIRAT,
];

export type Dzikir = {
  id: string;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  count: number;
};

export const DZIKIR: Dzikir[] = [
  {
    id: "subhanallah",
    title: "Subhanallah",
    arabic: "سُبْحَانَ اللَّهِ",
    latin: "Subhaanallaah.",
    translation: "Maha Suci Allah.",
    count: 33,
  },
  {
    id: "alhamdulillah",
    title: "Alhamdulillah",
    arabic: "الْحَمْدُ لِلَّهِ",
    latin: "Alhamdulillaah.",
    translation: "Segala puji bagi Allah.",
    count: 33,
  },
  {
    id: "allahu-akbar",
    title: "Allahu Akbar",
    arabic: "اللَّهُ أَكْبَرُ",
    latin: "Allaahu Akbar.",
    translation: "Allah Maha Besar.",
    count: 33,
  },
  {
    id: "tahlil",
    title: "Laa ilaaha illallaah",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    latin:
      "Laa ilaaha illallaah wahdahu laa syariika lah, lahul mulku wa lahul hamdu wa huwa 'alaa kulli syai-in qadiir.",
    translation:
      "Tidak ada Tuhan selain Allah Yang Maha Esa, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan bagi-Nya segala pujian, dan Dia Maha Kuasa atas segala sesuatu.",
    count: 100,
  },
  {
    id: "subhanallah-bihamdih",
    title: "Subhanallah wa bihamdih",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    latin: "Subhaanallaahi wa bihamdih.",
    translation: "Maha Suci Allah dan segala puji bagi-Nya.",
    count: 100,
  },
  {
    id: "audzu-kalimatillah",
    title: "A'udzu bi kalimatillah",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    latin: "A'uudzu bi kalimaatillaahit taammaati min syarri maa khalaq.",
    translation:
      "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan makhluk yang Dia ciptakan.",
    count: 3,
  },
];

export const TAHLIL_TEXT = {
  title: "Tahlil",
  arabic:
    "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
  latin:
    "Laa ilaaha illallaah wahdahu laa syariika lah, lahul mulku wa lahul hamdu yuhyii wa yumiitu wa huwa 'alaa kulli syai-in qadiir.",
  translation:
    "Tidak ada Tuhan selain Allah Yang Maha Esa, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan bagi-Nya segala pujian. Dia menghidupkan dan mematikan, dan Dia Maha Kuasa atas segala sesuatu.",
  note: "Tahlil dibaca berulang-ulang, umumnya 100 kali, sebagai dzikir dan doa untuk orang yang telah wafat.",
};

// ---------- Susunan bacaan tahlil (NU Online) ----------
// Sumber: NU Online, "Surat Yasin, Susunan Tahlil Singkat, dan Doa Arwah"
// (LBM PBNU, 11 Juni 2019) — dikutip lewat Telkomsel. Teks Arab disalin
// dari sumber tersebut; ejaan Latin disederhanakan mengikuti gaya aplikasi.
export type TahlilStep = {
  no: number;
  title: string;
  count?: string;
  arabic: string;
  latin: string;
  translation: string;
};

export const TAHLIL_STEPS: TahlilStep[] = [
  {
    no: 1,
    title: "Pengantar Al-Fatihah (Tawassul)",
    arabic:
      "إِلَى حَضْرَةِ النَّبِيِّ الْمُصْطَفَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَاٰلِهِ وَأَزْوَاجِهِ وَأَوْلَادِهِ وَذُرِّيَّاتِهِ الْفَاتِحَةُ\n\nثُمَّ إِلَى حَضْرَةِ إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِيْنَ وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِيْنَ وَالصَّحَابَةِ وَالتَّابِعِيْنَ وَالْعُلَمَاءِ الْعَامِلِيْنَ وَالْمُصَنِّفِيْنَ الْمُخْلِصِيْنَ وَجَمِيْعِ الْمَلَائِكَةِ الْمُقَرَّبِيْنَ، خُصُوْصًا إِلَى سَيِّدِنَا الشَّيْخِ عَبْدِ الْقَادِرِ الْجِيْلَانِي وَخُصُوْصًا إِلَى مُؤَسِّسِيْ جَمْعِيَّةِ نَهْضَةِ الْعُلَمَاءِ الْفَاتِحَةُ\n\nثُمَّ إِلَى جَمِيْعِ أَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ مِنْ مَشَارِقِ الْأَرْضِ إِلَى مَغَارِبِهَا بَرِّهَا وَبَحْرِهَا خُصُوْصًا إِلَى اٰبَائِنَا وَأُمَّهَاتِنَا وَأَجْدَادِنَا وَجَدَّاتِنَا وَمَشَايِخِنَا وَمَشَايِخِ مَشَايِخِنَا وَأَسَاتِذَتِنَا وَأَسَاتِذَةِ أَسَاتِذَتِنَا وَلِمَنْ أَحْسَنَ إِلَيْنَا وَلِمَنِ اجْتَمَعْنَا هٰهُنَا بِسَبَبِهِ الْفَاتِحَةُ\n\nثُمَّ إِلَى جَمِيْعِ أَهْلِ الْقُبُوْرِ مِمَّنْ ذُكِرَتْ أَسْمَاؤُهُ فِيْ هٰذِهِ الرِّسَالَةِ حَضْرَةِ رُوْحِ … وَحَضْرَةِ رُوْحِ … وَحَضْرَةِ رُوْحِ … رَحِمَهُمُ اللهُ وَغَفَرَهُمْ، الْفَاتِحَةُ",
    latin:
      "Ila hadratin-nabiyyil-musthafa sayyidina Muhammadin shallallahu 'alaihi wa sallama wa alihi wa azwajihi wa awladihi wa dzurriyyatihi, al-Fatihah. Tsumma ila hadrati ikhwanihi minal-anbiya'i wal-mursalina wal-auliya'i wasy-syuhada'i wash-shalihina wash-shahabati wat-tabi'ina wal-'ulama'il-'amilina wal-mushannifinal-mukhlishina wa jami'il-malaikatil-muqarrabin, khushushan ila sayyidinasy-syaikh 'Abdil Qadir al-Jilani wa khushushan ila mu'assisi jam'iyyah Nahdlatil Ulama, al-Fatihah. Tsumma ila jami'i ahlil-quburi minal-muslimina wal-muslimati wal-mu'minina wal-mu'minati min masyariqil-ardhi ila magharibiha barriha wa bahriha, khushushan ila aba'ina wa ummahatina wa ajdadina wa jaddatina wa masyayikhina wa masyayikhi masyayikhina wa asatidzatina wa asatidzatina wa liman ahsana ilaina wa liman ijtama'na hahuna bisababihi, al-Fatihah. (Sebutkan nama arwah pada bagian keempat.)",
    translation:
      "Untuk yang terhormat Nabi Muhammad SAW, segenap keluarga, istri-istrinya, anak-anaknya, dan keturunannya; lalu kepada segenap saudara beliau dari kalangan para nabi, rasul, wali, syuhada, orang-orang saleh, sahabat, tabi'in, ulama yang mengamalkan ilmunya, ulama penulis yang ikhlas, dan semua malaikat Muqarrabin, terkhusus kepada Syekh Abdul Qadir al-Jilani dan para pendiri Nahdlatul Ulama; kemudian kepada semua ahli kubur Muslimin, Muslimat, Mukminin, Mukminat dari Timur ke Barat, baik di laut dan di darat, khususnya bapak kami, ibu kami, kakek kami, nenek kami, guru kami, pengajar dari guru kami, mereka yang telah berbuat baik kepada kami, dan bagi ahli kubur yang menjadi sebab kami berkumpul di sini; serta kepada arwah yang namanya disebutkan. Bacaan Al-Fatihah ini kami tujukan kepada Allah dan pahalanya untuk mereka semua. Al-Fatihah.",
  },
  {
    no: 2,
    title: "Surat Al-Fatihah",
    arabic:
      "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ. اَلْحَمْدُ لِلهِ رَبِّ الْعَالَمِيْنَ. اَلرَّحْمَنِ الرَّحِيْمِ. مَالِكِ يَوْمِ الدِّيْنِ. اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ. اِهْدِنَا الصِّرَاطَ الَّمُسْتَقِيْمَ. صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّالِّيْنَ. اَمِينْ",
    latin:
      "Bismillahirrahmanirrahim. Alhamdulillahi rabbil 'alamin. Ar-rahmanir-rahim. Maliki yaumiddin. Iyyaka na'budu wa iyyaka nasta'in. Ihdinash-shirathal-mustaqim. Shirathal-ladzina an'amta 'alaihim ghairil-maghdhubi 'alaihim wa ladh-dhallin. Amin.",
    translation:
      "Dengan menyebut nama Allah yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam. Yang Maha Pengasih lagi Maha Penyayang. Yang menguasai hari pembalasan. Hanya kepada-Mu kami menyembah. Hanya kepada-Mu pula kami memohon pertolongan. Tunjukkanlah kami ke jalan yang lurus, yaitu jalan orang-orang yang telah Kauanugerahi nikmat kepada mereka, bukan jalan mereka yang dimurkai dan bukan pula jalan mereka yang sesat. Semoga Kaukabulkan permohonan kami.",
  },
  {
    no: 3,
    title: "Surat Al-Ikhlas",
    count: "3x",
    arabic:
      "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ. قُلْ هُوَ اللهُ اَحَدٌ. اَللهُ الصَّمَدُ. لَمْ يَلِدْ وَلَمْ يُوْلَدْ. وَلَمْ يَكٌنْ لَهُ كُفُوًا اَحَدٌ",
    latin:
      "Bismillahirrahmanirrahim. Qul huwallahu ahad, Allahush-shamad, lam yalid wa lam yulad, wa lam yakul lahu kufuwan ahad. (3 kali)",
    translation:
      "Dengan menyebut nama Allah yang Maha Pengasih lagi Maha Penyayang. Katakanlah, Dialah yang Maha Esa. Allah adalah Tuhan tempat bergantung oleh segala sesuatu. Dia tidak beranak dan tidak diperanakkan. Dan tidak ada seorang pun yang setara dengan-Nya. (3 kali)",
  },
  {
    no: 4,
    title: "Tahlil dan Takbir",
    arabic: "لاَ اِلَهَ اِلاَّ اللهُ وَاللهُ اَكْبَرُ",
    latin: "La ilaha illallah, Allahu Akbar.",
    translation: "Tiada tuhan yang layak disembah kecuali Allah. Allah Maha Besar.",
  },
  {
    no: 5,
    title: "Surat Al-Falaq",
    count: "3x",
    arabic:
      "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ. قُلْ اَعُوْذُ بِرَبِّ الْفَلَقِ. مِنْ شَرِّ مَا خَلَقَ. وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَ. وَمِنْ شَرِّ النَّفَاثاتِ فِى الْعُقَدِ. وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ",
    latin:
      "Bismillahirrahmanirrahim. Qul a'udzu bi rabbil-falaq. Min syarri ma khalaq. Wa min syarri ghasiqin idza waqab. Wa min syarrin-naffatsati fil-'uqad. Wa min syarri hasidin idza hasad. (3 kali)",
    translation:
      "Dengan menyebut nama Allah yang Maha Pengasih lagi Maha Penyayang. Katakanlah, 'Aku berlindung kepada Tuhan yang menguasai waktu subuh dari kejahatan makhluk-Nya. Dari kejahatan malam apabila telah gelap gulita. Dan dari kejahatan wanita-wanita tukang sihir yang mengembus nafasnya pada buhul-buhul. Dan dari kejahatan orang-orang yang dengki apabila ia mendengki.' (3 kali)",
  },
  {
    no: 6,
    title: "Tahlil dan Takbir",
    arabic: "لاَ اِلَهَ اِلاَّ اللهُ وَاللهُ اَكْبَرُ",
    latin: "La ilaha illallah, Allahu Akbar.",
    translation: "Tiada tuhan yang layak disembah kecuali Allah. Allah Maha Besar.",
  },
  {
    no: 7,
    title: "Surat An-Nas",
    count: "3x",
    arabic:
      "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ. قُلْ اَعُوْذُ بِرَبِّ النَّاسِ. مَلِكِ النَّاسِ. اِلَهِ النَّاسِ. مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ. الَّذِى يُوَسْوِسُ فِى صُدُوْرِ النَّاسِ. مِنَ الْجِنَّةِ وَالنَّاسِ",
    latin:
      "Bismillahirrahmanirrahim. Qul a'udzu bi rabbin-nas. Malikin-nas. Ilahin-nas. Min syarril-waswasil-khannas. Alladzi yuwaswisu fi shudurin-nas. Minal-jinnati wan-nas. (3 kali)",
    translation:
      "Dengan menyebut nama Allah yang Maha Pengasih lagi Maha Penyayang. Katakanlah, 'Aku berlindung kepada Tuhan manusia, Raja manusia, Sesembahan manusia, dari kejahatan bisikan setan yang biasa bersembunyi. Yang membisikkan kejahatan ke dalam dada manusia. Dari setan dan manusia.' (3 kali)",
  },
  {
    no: 8,
    title: "Tahlil dan Takbir",
    arabic: "لاَ اِلَهَ اِلاَّ اللهُ وَاللهُ اَكْبَرُ",
    latin: "La ilaha illallah, Allahu Akbar.",
    translation: "Tiada tuhan yang layak disembah kecuali Allah. Allah Maha Besar.",
  },
  {
    no: 9,
    title: "Surat Al-Fatihah",
    arabic:
      "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ. اَلْحَمْدُ لِلهِ رَبِّ الْعَالَمِيْنَ. اَلرَّحْمَنِ الرَّحِيْمِ. مَالِكِ يَوْمِ الدِّيْنِ. اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ. اِهْدِنَا الصِّرَاطَ الَّمُسْتَقِيْمَ. صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّالِّيْنَ. اَمِينْ",
    latin:
      "Bismillahirrahmanirrahim. Alhamdulillahi rabbil 'alamin. Ar-rahmanir-rahim. Maliki yaumiddin. Iyyaka na'budu wa iyyaka nasta'in. Ihdinash-shirathal-mustaqim. Shirathal-ladzina an'amta 'alaihim ghairil-maghdhubi 'alaihim wa ladh-dhallin. Amin.",
    translation:
      "Dengan menyebut nama Allah yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam. Yang Maha Pengasih lagi Maha Penyayang. Yang menguasai hari pembalasan. Hanya kepada-Mu kami menyembah. Hanya kepada-Mu pula kami memohon pertolongan. Tunjukkanlah kami ke jalan yang lurus, yaitu jalan orang-orang yang telah Kauanugerahi nikmat kepada mereka, bukan jalan mereka yang dimurkai dan bukan pula jalan mereka yang sesat. Semoga Kaukabulkan permohonan kami.",
  },
  {
    no: 10,
    title: "Surat Al-Baqarah Ayat 1–5",
    arabic:
      "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ، الۤمّۤ، ذٰلِكَ الْكِتٰبُ لَا رَيْبَ فِيْهِ هُدًى لِّلْمُتَّقِيْنَ، الَّذِيْنَ يُؤْمِنُوْنَ بِالْغَيْبِ وَيُقِيْمُوْنَ الصَّلٰوةَ وَمِمَّا رَزَقْنٰهُمْ يُنْفِقُوْنَ، وَالَّذِيْنَ يُؤْمِنُوْنَ بِمَآ اُنْزِلَ اِلَيْكَ وَمَآ اُنْزِلَ مِنْ قَبْلِكَ وَبِالْاٰخِرَةِ هُمْ يُوْقِنُوْنَ، اُولٰۤىِٕكَ عَلٰى هُدًى مِّنْ رَّبِّهِمْ وَاُولٰۤىِٕكَ هُمُ الْمُفْلِحُوْنَ",
    latin:
      "Bismillahirrahmanirrahim. Alif lam mim. Dzalikal-kitabu la raiba fihi, hudal-lilmuttaqin. Alladzina yu'minuna bil-ghaibi wa yuqimunash-shalata wa mimma razaqnahum yunfiqun. Wal-ladzina yu'minuna bima unzila ilaika wa ma unzila min qablika, wa bil-akhirati hum yuqinun. Ula'ika 'ala hudam-mir-rabbihim wa ula'ika humul-muflihun.",
    translation:
      "Dengan menyebut nama Allah yang Maha Pengasih lagi Maha Penyayang. Alif lam mim. Demikian itu kitab ini tidak ada keraguan padanya. Sebagai petunjuk bagi mereka yang bertakwa. Yaitu mereka yang beriman kepada yang gaib, yang mendirikan shalat, dan menafkahkan sebagian rezeki yang kami anugerahkan kepada mereka. Dan mereka yang beriman kepada kitab Al-Qur'an yang telah diturunkan kepadamu (Muhammad SAW) dan kitab-kitab yang telah diturunkan sebelumnya, serta mereka yakin akan adanya kehidupan akhirat. Mereka itulah yang tetap mendapat petunjuk dari Tuhannya. Merekalah orang-orang yang beruntung.",
  },
  {
    no: 11,
    title: "Surat Al-Baqarah Ayat 163",
    arabic: "وَاِلَهُكُمْ اِلَهٌ وَّاحِدٌ لاَ اِلَهَ اِلاَّ هُوَ الرَّحْمَنُ الرَّحِيْمُ",
    latin: "Wa ilahukum ilahun wahid, la ilaha illa huwar-rahmanur-rahim.",
    translation:
      "Dan Tuhan kalian adalah Tuhan yang Maha Esa. Tiada tuhan yang layak disembah kecuali Dia yang Maha Pengasih lagi Maha Penyayang.",
  },
  {
    no: 12,
    title: "Ayat Kursi (Surat Al-Baqarah Ayat 255)",
    arabic:
      "اللهُ لاَ اِلَهَ اِلاَّ هُوَ الْحَىُّ الْقَيُّومُ، لاَ تَأْخُذُهُ سِنَةٌ وَلاَ نَوْمٌ، لَّهُ مَا فِى السَّمَوَاتِ وَمَا فِى الْاَرْضِ، مَنْ ذَا الَّذِى يَشْفَعُ عِنْدَهُ اِلاَّ بِاِذْنِهِ، يَعْلَمُ مَا بَينَ اَيْدِيْهِمِ وَمَا خَلْفَهُمْ، وَلاَ يُحِيْطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ اِلاَّ بِمَا شَاءَ، وَسِعَ كُرْسِيُّهُ السَّمَوَاتِ وَالْاَرْضَ، وَلاَ يَئُودُهُ حِفْظُهُمُا، وَهُوَ الْعَلِىُّ الْعَظِيْمُ",
    latin:
      "Allahu la ilaha illa huwal-hayyul-qayyum, la ta'khudzuhu sinatun wa la naum, lahu ma fis-samawati wa ma fil-ardh, man dzal-ladzi yasyfa'u 'indahu illa bi idznih, ya'lamu ma baina aidihim wa ma khalfahum, wa la yuhithuna bi syai'im min 'ilmihi illa bima sya', wasi'a kursiyyuhus-samawati wal-ardh, wa la ya'uduhu hifzhuhuma, wa huwal-'aliyyul-'azhim.",
    translation:
      "Allah, tiada yang layak disembah kecuali Dia yang hidup kekal lagi berdiri sendiri. Tidak mengantuk dan tidak tidur. Milik-Nya apa yang ada di langit dan di bumi. Tiada yang dapat memberikan syafa'at di sisi-Nya kecuali dengan izin-Nya. Dia mengetahui apa yang ada di hadapan dan di belakang mereka. Mereka tidak mengetahui sesuatu dari ilmu-Nya kecuali apa yang dikehendaki-Nya. Kursi Allah meliputi langit dan bumi. Dia tidak merasa berat menjaga keduanya. Dia Maha Tinggi lagi Maha Agung.",
  },
  {
    no: 13,
    title: "Dzikir",
    arabic:
      "أَسْتَغْفِرُ اللهَ الْعَظِيْمَ ×٣\n\nأَفْضَلُ الذِّكْرِ فَاعْلَمْ أَنَّهُ لَا إِلٰهَ إِلَّا اللهُ، حَيٌّ مَوْجُوْدٌ\n\nلَا إِلٰهَ إِلَّا اللهُ، حَيٌّ مَعْبُوْدٌ\n\nلَا إِلٰهَ إِلَّا اللهُ، حَيٌّ بَاقٍ\n\nلَا إِلٰهَ إِلَّا اللهُ ×١٠٠",
    latin:
      "Astaghfirullahal 'azhim (3 kali). Afdhaludz-dzikri fa'lam annahu la ilaha illallah, hayyun maujud. La ilaha illallah, hayyun ma'bud. La ilaha illallah, hayyun baqin. La ilaha illallah (100 kali).",
    translation:
      "Saya mohon ampun kepada Allah yang Maha Agung (3 kali). Sebaik-baik dzikir — ketahuilah — adalah lafal 'La ilaha illallah', tiada tuhan selain Allah, Dzat yang Mahahidup dan Wujud. Tiada tuhan selain Allah, Dzat yang Mahahidup dan disembah. Tiada tuhan selain Allah, Dzat yang Mahahidup dan kekal. Tiada tuhan selain Allah (100 kali).",
  },
  {
    no: 14,
    title: "Shalawat Nabi",
    count: "2x",
    arabic: "اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ اَللّٰهُمَّ صَلِّ عَلَيْهِ وَسَلِّمْ",
    latin: "Allahumma shalli 'ala sayyidina Muhammad, Allahumma shalli 'alaihi wa sallim. (2 kali)",
    translation:
      "Ya Allah, limpahkan rahmat takzim dan keselamatan kepada pemimpin kami, Nabi Muhammad. (2 kali)",
  },
  {
    no: 15,
    title: "Tasbih",
    arabic:
      "سُبْحَانَ اللهِ عَدَدَ مَا خَلَقَ اللهُ ×٧\n\nسُبْحَانَ اللهِ وَبِحَمْدِهِ سُبْحَانَ اللهِ الْعَظِيْمِ ×٣٣",
    latin:
      "Subhanallahi 'adada ma khalaqallah (7 kali). Subhanallahi wa bihamdihi, subhanallahil 'azhim (33 kali).",
    translation:
      "Mahasuci Allah sebanyak makhluk yang Allah ciptakan (7 kali). Mahasuci Allah dengan segala pujian untuk-Nya. Mahasuci Allah yang Mahaagung (33 kali).",
  },
  {
    no: 16,
    title: "Shalawat Nabi (Penutup)",
    count: "2x",
    arabic:
      "اَللّٰهُمَّ صَلِّ عَلَى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى اٰلِهِ وَصَحْبِهِ وَسَلِّمْ ×٢\n\nاَللّٰهُمَّ صَلِّ عَلَى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى اٰلِهِ وَصَحْبِهِ وَبَارِكْ وَسَلِّمْ أَجْمَعِيْنَ",
    latin:
      "Allahumma shalli 'ala habibika sayyidina Muhammadin wa 'ala alihi wa shahbihi wa sallim (2 kali). Allahumma shalli 'ala habibika sayyidina Muhammadin wa 'ala alihi wa shahbihi wa barik wa sallim ajma'in.",
    translation:
      "Ya Allah, limpahkan rahmat takzim dan keselamatan kepada kekasih-Mu, pemimpin kami, Nabi Muhammad, berikut keluarga dan sahabatnya (2 kali). Ya Allah, limpahkanlah rahmat kepada kekasih-Mu, pemimpin kami, Nabi Muhammad, berikut keluarga dan sahabatnya. Limpahkanlah pula berkah dan keselamatan kepada mereka semua.",
  },
];

// ---------- Susunan bacaan tahlil LENGKAP (NU Online / Kitab Majmu' Syarif) ----------
// Sumber: NU Online, "Susunan Bacaan Tahlil, Doa Arwah Lengkap, dan Terjemahannya"
// (Muhammad Syakir NF, 21 April 2023), mengutip susunan lengkap dari Kitab
// Majmu' Syarif. Dibaca lewat reproduksi Laduni.id + Scribd (islam.nu.or.id
// tidak bisa dibuka dari lingkungan riset); ayat Qur'an di-cross-check ke
// Quran.com API v4 text_imlaei (2:284-286, 11:73, 33:33, 33:56, 3:173, 8:40).
// Latin = transliterasi penyusun (sumber tidak memberi Latin); terjemahan dari
// sumber kecuali ditandai [terjemahan penyusun]. Langkah 2-12 memakai ulang
// entri TAHLIL_STEPS yang sudah terverifikasi (jangan diketik ulang).
// BEDA dengan versi ringkas: Al-Falaq/An-Nas dibaca 1x (ringkas 3x), tahlil
// dibaca 160x (ringkas 100x); tawassul lengkap singkat dan TIDAK punya slot nama.
export const TAHLIL_LENGKAP: TahlilStep[] = [
  {
    no: 1,
    title: "Pengantar Al-Fatihah (Tawassul)",
    arabic:
      "اِلَى حَضْرَةِ النَّبِيِّ صَلَّى اللهُ عَلَيهِ وَسَلَّمَ وَاَلِهِ وصَحْبِهِ شَيْءٌ لِلهِ لَهُمُ الْفَاتِحَةُ",
    latin:
      "Ila hadhratin-nabiyyi shallallahu 'alaihi wa sallama wa alihi wa shahbihi, syai'un lillahi lahumul-Fatihah.",
    translation:
      "Untuk yang terhormat Nabi Muhammad SAW, segenap keluarga, dan para sahabatnya. Bacaan Al-Fatihah ini kami tujukan kepada Allah dan pahalanya untuk mereka semua. Al-Fatihah.",
  },
  { ...TAHLIL_STEPS[1] },
  { ...TAHLIL_STEPS[2] },
  { ...TAHLIL_STEPS[3] },
  {
    no: 5,
    title: "Surat Al-Falaq",
    arabic: TAHLIL_STEPS[4].arabic,
    latin:
      "Bismillahirrahmanirrahim. Qul a'udzu bi rabbil-falaq. Min syarri ma khalaq. Wa min syarri ghasiqin idza waqab. Wa min syarrin-naffatsati fil-'uqad. Wa min syarri hasidin idza hasad.",
    translation:
      "Dengan menyebut nama Allah yang Maha Pengasih lagi Maha Penyayang. Katakanlah, 'Aku berlindung kepada Tuhan yang menguasai waktu subuh dari kejahatan makhluk-Nya. Dari kejahatan malam apabila telah gelap gulita. Dan dari kejahatan wanita-wanita tukang sihir yang mengembus nafasnya pada buhul-buhul. Dan dari kejahatan orang-orang yang dengki apabila ia mendengki.'",
  },
  { ...TAHLIL_STEPS[5] },
  {
    no: 7,
    title: "Surat An-Nas",
    arabic: TAHLIL_STEPS[6].arabic,
    latin:
      "Bismillahirrahmanirrahim. Qul a'udzu bi rabbin-nas. Malikin-nas. Ilahin-nas. Min syarril-waswasil-khannas. Alladzi yuwaswisu fi shudurin-nas. Minal-jinnati wan-nas.",
    translation:
      "Dengan menyebut nama Allah yang Maha Pengasih lagi Maha Penyayang. Katakanlah, 'Aku berlindung kepada Tuhan manusia, Raja manusia, Sesembahan manusia, dari kejahatan bisikan setan yang biasa bersembunyi. Yang membisikkan kejahatan ke dalam dada manusia. Dari setan dan manusia.'",
  },
  { ...TAHLIL_STEPS[7] },
  { ...TAHLIL_STEPS[8] },
  { ...TAHLIL_STEPS[9] },
  { ...TAHLIL_STEPS[10] },
  { ...TAHLIL_STEPS[11] },
  {
    no: 13,
    title: "Surat Al-Baqarah Ayat 284–286",
    arabic:
      "لِلَّهِ مَا فِى السَّمَوَاتِ وَمَا فِى الْاَرْضِ. وَاِنْ تُبْدُوْا مَا فِى اَنْفُسِكُمْ اَوْ تَخْفُوْهُ يُحَاسِبْكُمْ بِهِ اللهُ. فَيَغْفِرُ لَمِنْ يَّشَاءُ وَيُعْذِّبُ مَنْ يَّشَاءُ. وَاللهُ عَلَى كُلِّ شَىْءٍ قَدِيْرٌ. اَمَنَ الرَّسُوْلُ بِمَا اُنْزِلَ اِلَيْهِ مِنْ رَّبِّهِ وَالْمُؤْمِنُوْنَ. كُلٌّ اَمَنَ بِاللهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ. لَا نُفَرِّقُ بَيْنَ اَحَدٍ مِّنْ رُّسُلِهِ. وَقَالُوْا سَمِعْنَا وَاَطَعْنَا غُفْرَانَكَ رَبَّنَا وَاِلَيْكَ الْمَصِيْرُ. لَا يُكَلِّفُ اللهُ نَفْسًا اِلَّا وُسْعَهَا. لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكَتْسَبَتْ. رَبَّنَا لَا تُؤَاخِذْنَا اِنْ نَسِيْنَا اَوْ اَخْطَاْنَا. رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا اِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِيْنَ مِنْ قَبْلِنَا. رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ. وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا اَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِيْنَ",
    latin:
      "Lillahi ma fis-samawati wa ma fil-ardh. Wa in tubdu ma fi anfusikum au tukhfuhu yuhasibkum bihillah. Fa yaghfiru liman yasya' wa yu'adzdzibu man yasya'. Wallahu 'ala kulli syai'in qadir. Amanar-rasulu bima unzila ilaihi mir-rabbihi wal-mu'minun. Kullun amana billahi wa mala'ikatihi wa kutubihi wa rusulihi. La nufarriqu baina ahadim mir-rusulihi. Wa qalu sami'na wa atha'na, ghufranaka rabbana wa ilaikal-mashir. La yukallifullahu nafsan illa wus'aha. Laha ma kasabat wa 'alaiha maktasabat. Rabbana la tu'akhidzna in nasina au akhtha'na. Rabbana wa la tahmil 'alaina ishran kama hamaltahu 'alal-ladzina min qablina. Rabbana wa la tuhammilna ma la thaqata lana bihi. Wa'fu 'anna waghfir lana warhamna, anta maulana fanshurna 'alal-qaumil-kafirin.",
    translation:
      "Hanya milik Allah segala yang ada di langit dan yang ada di bumi. Jika kamu menyatakan atau merahasiakan apa saja yang di hatimu, maka kamu dengan itu semua tetap akan diperhitungkan oleh Allah. Dia akan mengampuni dan menyiksa orang yang dikehendaki. Allah maha kuasa atas segala sesuatu. Rasulullah dan orang-orang yang beriman mempercayai apa saja yang diturunkan kepadanya dari Tuhannya. Semuanya beriman kepada Allah, para malaikat-Nya, kitab-kitab-Nya, dan kepada para utusan-Nya. 'Kami tidak membeda-bedakan seorang rasul dari lainnya.' Mereka berkata, 'Kami mendengar dan kami menaati. Ampunan-Mu, wahai Tuhan kami, yang kami harapkan. Hanya kepada-Mu tempat kembali.' Allah tidak membebani seseorang kecuali dengan kemampuannya. Ia mendapat balasan atas apa yang dia perbuat dan siksaan dari apa yang dia lakukan. 'Tuhan kami, janganlah Kau siksa kami jika kami terlupa atau salah. Tuhan kami, jangan Kau tanggungkan pada kami beban berat sebagaimana Kaubebankan kaum sebelum kami. Jangan pula Kaubebankan pada kami sesuatu yang kami tidak mampu. Ampunilah kami. Kasihanilah kami. Kau pemimpin kami. Tolonglah kami menghadapi golongan kafir.'",
  },
  {
    no: 14,
    title: "Surat Hud Ayat 73",
    count: "3x",
    arabic:
      "ارْحَمْنَا، يَا اَرْحَمَ الرَّاحِمِيْنَ (3x)\n\nرَحْمَةُ اللهِ وَبَرَكَاتُهُ عَلَيْكُمْ أَهْلَ الْبَيْتِ إِنَّهُ حَمِيدٌ مَجِيدٌ",
    latin:
      "Irhamna, ya arhamar-rahimin. (3 kali) Rahmatullahi wa barakatuhu 'alaikum ahlal-bait, innahu hamidum-majid.",
    translation:
      "Kasihani kami, wahai Tuhan yang maha kasih. (3 kali) Rahmat Allah dan berkah-Nya (dilimpahkan) atas kamu, wahai ahlul bait. Sesungguhnya Allah Maha Terpuji lagi Maha Mulia. [Bagian kedua terjemahan penyusun dari ayat 11:73]",
  },
  {
    no: 15,
    title: "Surat Al-Ahzab Ayat 33",
    arabic:
      "اِنَّمَا يُريِدُ اللهُ لِيُذْهِبَ عَنْكُمُ الرِّجْسَ اَهْلَ الْبَيْتِ وَيُطَهِّرَكُمْ تَطْهِيْرًا",
    latin:
      "Innama yuriduillahu li yudzhiba 'ankumur-rijsa ahlal-baiti wa yuthahhirakum tathhira.",
    translation:
      "Sungguh Allah berkehendak menghilangkan segala kotoran padamu, wahai ahlul bait, dan menyucikanmu sebersih-bersihnya.",
  },
  {
    no: 16,
    title: "Surat Al-Ahzab Ayat 56",
    arabic:
      "اِنَّ اللهَ وَمَلاَئِكَتَهُ يُصَلُّوْنَ عَلَى النَّبِيِّ، يَا أَيُّهَا الَّذِيْنَ آمَنُوْا صَلُّوْا عَلَيْهِ وَسَلِّمُوْا تَسْلِيْمًا",
    latin:
      "Innallaha wa mala'ikatahu yushalluna 'alan-nabiyyi, ya ayyuhal-ladzina amanu shallu 'alaihi wa sallimu taslima.",
    translation:
      "Sungguh Allah dan para malaikat-Nya bershalawat untuk nabi. Wahai orang-orang yang beriman, bacalah shalawat untuknya dan ucapkanlah salam penghormatan kepadanya.",
  },
  {
    no: 17,
    title: "Shalawat Nabi",
    count: "3x",
    arabic:
      "اَلَّلهُمَّ صَلِّ أَفْضَلَ صَلَاةٍ عَلَى أَسْعَدِ مَخْلُوْقَاتِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى اَلِهِ وَصَحْبِهِ وَسَلِّمْ، عَدَدَ مَعْلُوْمَاتِكَ وَمِدَادَ كَلِمَاتِكَ كُلَّمَا ذَكَرَكَ الذَّاكِرُوْنَ وَغَفَلَ عَنْ ذِكْرِكَ الْغَافِلُوْنَ",
    latin:
      "Allahumma shalli afdhala shalatin 'ala as'adi makhluqatika sayyidina Muhammadin wa 'ala alihi wa shahbihi wa sallim, 'adada ma'lumatika wa midada kalimatika kullama dzakarakadz-dzakiruna wa ghafala 'an dzikrikal-ghafilun. (3 kali)",
    translation:
      "Ya Allah, tambahkanlah rahmat dan kesejahteraan untuk pemimpin dan tuan kami Nabi Muhammad SAW, serta keluarganya, sebanyak pengetahuan-Mu dan sebanyak tinta kalimat-kalimat-Mu pada saat zikir orang-orang yang ingat dan pada saat lengah orang-orang yang lalai berzikir kepada-Mu.",
  },
  {
    no: 18,
    title: "Salam Nabi",
    arabic:
      "وَسَلِّمْ وَرَضِيَ اللهُ تَعَالَى عَنْ اَصْحَابِ سَيِّدِنَا رَسُوْلِ اللهِ اَجْمَعِيْنَ",
    latin:
      "Wa sallim wa radiyallahu ta'ala 'an ashhabi sayyidina rasulillahi ajma'in.",
    translation:
      "Semoga Allah yang maha suci dan tinggi meridhai para sahabat dari pemimpin kami (Rasulullah).",
  },
  {
    no: 19,
    title: "Surat Ali Imran Ayat 173 dan Surat Al-Anfal Ayat 40",
    arabic:
      "حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيْلُ. نِعْمَ الْمَوْلَى وَنِعْمَ النَّصِيْرُ",
    latin:
      "Hasbunallahu wa ni'mal-wakil. Ni'mal-maula wa ni'man-nashir.",
    translation:
      "'Cukup Allah bagi kami. Dia sebaik-baik wakil.' (Ali Imran 173). 'Dia sebaik-baik pemimpin dan penolong.' (Al-Anfal 40).",
  },
  {
    no: 20,
    title: "Hauqalah",
    arabic:
      "وَلَاحَوْلَ وَلَا قُوَّةَ اِلَّا بِاللهِ العَلِيِّ الْعَظِيْمِ",
    latin:
      "Wa la haula wa la quwwata illa billahil-'aliyyil-'azhim.",
    translation:
      "Tidak ada daya dan kekuatan kecuali dengan pertolongan Allah yang maha tinggi dan agung.",
  },
  {
    no: 21,
    title: "Istighfar",
    count: "3x",
    arabic:
      "اَسْتَغْفِرُاللهَ الْعَظِيْمَ، الَّذِيْ لَا اِلَهَ اِلَّا هُوَ الحَيُّ القَيُّوْمُ وَأَتُوْبُ إِلَيْهِ (3x)",
    latin:
      "Astaghfirullahal-'azhim, alladzi la ilaha illa huwal-hayyul-qayyum wa atubu ilaih. (3 kali)",
    translation:
      "Saya mohon ampun kepada Allah yang maha agung, (Allah) yang tiada tuhan selain Dia yang maha hidup, lagi terjaga. Aku bertobat kepada-Nya. (3 kali)",
  },
  {
    no: 22,
    title: "Hadits Keutamaan Tahlil",
    arabic:
      "اَفْضَلُ الذِّكْرِ فَاعْلَمْ اَنَّهُ لَااِلَهَ اِلَّا اللهُ، حَيٌّ مَوْجُوْدٌ\n\nلَااِلَهَ اِلَّا اللهُ، حَيٌّ مَعْبُوْدٌ\n\nلَااِلَهَ اِلَّا اللهُ، حَىٌّ بَاقٍ الَّذِيْ لَا يَمُوْتُ",
    latin:
      "Afdhaludz-dzikri fa'lam annahu la ilaha illallah, hayyun maujud. La ilaha illallah, hayyun ma'bud. La ilaha illallah, hayyun baqin alladzi la yamut.",
    translation:
      "Sebaik-baik zikir — ketahuilah — adalah lafal 'La ilaha illallah', tiada tuhan selain Allah, zat yang hidup dan ujud. Tiada tuhan selain Allah, zat yang hidup dan disembah. Tiada tuhan selain Allah, zat kekal yang takkan mati.",
  },
  {
    no: 23,
    title: "Tahlil",
    count: "160x",
    arabic: "لَااِلَهَ اِلَّا اللهُ",
    latin: "La ilaha illallah. (160 kali)",
    translation: "Tiada tuhan selain Allah. (160 kali)",
  },
  {
    no: 24,
    title: "Dua Kalimat Syahadat",
    arabic:
      "لَا اِلَهَ اِلَّا اللهُ مُحَمَّدٌ رَّسُوْلُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ\n\nعَلَيْهَا نَحْيَا وَعَلَيْهَا نَمُوْتُ وَعَلَيْهَا نُبْعَثُ إِنْ شَاءَ اللهُ تَعَالَى مِنَ الآمِنِيْنَ",
    latin:
      "La ilaha illallah, Muhammadur-rasulullah shallallahu 'alaihi wa sallam. 'Alaiha nahya wa 'alaiha namut wa 'alaiha nub'atsu in sya'allahu ta'ala minal-aminin.",
    translation:
      "Tiada tuhan selain Allah. Nabi Muhammad SAW utusan-Nya. Dengan kalimat itu, kami hidup. Dengannya, kami wafat. Dengannya pula insya Allah kelak kami dibangkitkan termasuk orang yang aman.",
  },
];

// ---------- Wirid Sesudah Shalat ----------
// Rangkaian zikir & doa setelah salat fardu, dibaca berurutan.
// Tiap bacaan terverifikasi ke sumbernya (bukan karangan):
// - Istighfar + Allahumma antas-salam: HR. Muslim 591–592
// - Tahlil: HR. Muslim 594; 10x setelah Subuh (HR. Tirmidhi 3474) &
//   Maghrib (HR. Tirmidhi 3534), dengan tambahan "yuhyi wa yumit"
// - Allahumma la mani'a: HR. Bukhari 844, Muslim 593
// - Tasbih–tahmid–takbir 33x + tahlil ke-100: HR. Muslim 597
// - Ayat Kursi: HR. An-Nasa'i (al-Kubra 9848), dinilai shahih oleh
//   al-Albani (Shahih al-Jami' 6464); teks dipakai dari TAHLIL_STEPS
//   no. 12 di file ini, bukan ditulis ulang
// - Al-Ikhlas, Al-Falaq, An-Nas: teks Uthmani + terjemahan Kemenag 2019
//   (Quran.com API v4, resource 33, diverifikasi per ayat 2026-11-20);
//   1x setiap selesai salat (HR. Abu Dawud 1523, Shahih), 3x setelah
//   Subuh & Maghrib (HR. Abu Dawud 5082, Hasan)
// - Allahumma a'inni: HR. Abu Dawud 1522, Shahih (al-Albani)
// - Doa setelah Subuh: HR. Ibnu Majah 925, Shahih (sudah terverifikasi
//   di lib/doa-katalog/ibadah.ts)
export type WiridItem = {
  id: string;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  count: number;
  source: string;
  status: "Shahih" | "Hasan" | "Al-Qur'an" | "Doa umum";
  note?: string;
  special?: string;
};

const AYAT_KURSI_STEP = TAHLIL_STEPS.find((s) => s.no === 12)!;

export const WIRID_SESUDAH_SHALAT: WiridItem[] = [
  {
    id: "wirid-istighfar",
    title: "Istighfar",
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    latin: "Astaghfirullaah.",
    translation: "Aku memohon ampun kepada Allah.",
    count: 3,
    source: "HR. Muslim 591–592",
    status: "Shahih",
    note: "Dibaca 3x segera setelah salam, sebelum beranjak dari tempat salat.",
  },
  {
    id: "wirid-antas-salam",
    title: "Allahumma Antas-Salam",
    arabic:
      "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
    latin:
      "Allaahumma antas salaam, wa minkas salaam, tabaarakta yaa dzal jalaali wal ikraam.",
    translation:
      "Ya Allah, Engkaulah As-Salam (Maha Pemberi keselamatan), dan dari-Mu datangnya keselamatan. Maha Berkah Engkau, wahai Pemilik keagungan dan kemuliaan.",
    count: 1,
    source: "HR. Muslim 591–592",
    status: "Shahih",
  },
  {
    id: "wirid-tahlil",
    title: "Tahlil",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    latin:
      "Laa ilaaha illallaahu wahdahu laa syariika lah, lahul mulku wa lahul hamdu wa huwa 'alaa kulli syai'in qadiir.",
    translation:
      "Tiada Tuhan selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya segala kerajaan dan bagi-Nya segala puji, dan Dia Maha Kuasa atas segala sesuatu.",
    count: 1,
    source: "HR. Muslim 594",
    status: "Shahih",
    note: "Setelah Subuh dan Maghrib dibaca 10x, dengan tambahan 'yuhyi wa yumit': '... lahul-mulku wa lahul-hamdu, yuhyi wa yumit, wa huwa 'alaa kulli syai'in qadiir' (HR. Tirmidhi 3474 untuk Subuh; HR. Tirmidhi 3534 untuk Maghrib).",
  },
  {
    id: "wirid-la-mania",
    title: "Allahumma La Mani'a",
    arabic:
      "اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ",
    latin:
      "Allaahumma laa maani'a limaa a'thaita, wa laa mu'thiya limaa mana'ta, wa laa yanfa'u dzal-jaddi minkal-jadd.",
    translation:
      "Ya Allah, tidak ada yang dapat menghalangi apa yang Engkau berikan, dan tidak ada yang dapat memberi apa yang Engkau halangi; dan kekayaan tidak bermanfaat bagi pemiliknya di hadapan-Mu.",
    count: 1,
    source: "HR. Bukhari 844, Muslim 593",
    status: "Shahih",
  },
  {
    id: "wirid-subhanallah",
    title: "Subhanallah",
    arabic: "سُبْحَانَ اللَّهِ",
    latin: "Subhaanallaah.",
    translation: "Maha Suci Allah.",
    count: 33,
    source: "HR. Muslim 597",
    status: "Shahih",
  },
  {
    id: "wirid-alhamdulillah",
    title: "Alhamdulillah",
    arabic: "الْحَمْدُ لِلَّهِ",
    latin: "Alhamdulillaah.",
    translation: "Segala puji bagi Allah.",
    count: 33,
    source: "HR. Muslim 597",
    status: "Shahih",
  },
  {
    id: "wirid-allahu-akbar",
    title: "Allahu Akbar",
    arabic: "اللَّهُ أَكْبَرُ",
    latin: "Allaahu Akbar.",
    translation: "Allah Maha Besar.",
    count: 33,
    source: "HR. Muslim 597",
    status: "Shahih",
  },
  {
    id: "wirid-tahlil-100",
    title: "Tahlil Penutup (bacaan ke-100)",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    latin:
      "Laa ilaaha illallaahu wahdahu laa syariika lah, lahul mulku wa lahul hamdu wa huwa 'alaa kulli syai'in qadiir.",
    translation:
      "Tiada Tuhan selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya segala kerajaan dan bagi-Nya segala puji, dan Dia Maha Kuasa atas segala sesuatu.",
    count: 1,
    source: "HR. Muslim 597",
    status: "Shahih",
    note: "Dengan tahlil ini genap 100 bacaan; dosanya diampuni meski sebanyak buih di lautan.",
  },
  {
    id: "wirid-ayat-kursi",
    title: "Ayat Kursi (Al-Baqarah 255)",
    arabic: AYAT_KURSI_STEP.arabic,
    latin: AYAT_KURSI_STEP.latin,
    translation: AYAT_KURSI_STEP.translation,
    count: 1,
    source: "HR. An-Nasa'i (al-Kubra 9848), dinilai shahih oleh al-Albani",
    status: "Shahih",
    note: "Siapa membacanya setelah salat fardu, tidak ada yang menghalanginya masuk surga kecuali kematian.",
  },
  {
    id: "wirid-al-ikhlas",
    title: "Surat Al-Ikhlas",
    arabic:
      "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ قُلْ هُوَ ٱللَّهُ أَحَدٌ ٱللَّهُ ٱلصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ",
    latin:
      "Bismillahirrahmanirrahim. Qul huwallaahu ahad. Allaahush-shamad. Lam yalid wa lam yuulad. Wa lam yakul-lahuu kufuwan ahad.",
    translation:
      "Dengan menyebut nama Allah yang Maha Pengasih lagi Maha Penyayang. Katakanlah (Muhammad), 'Dialah Allah, Yang Maha Esa.' Allah tempat meminta segala sesuatu. (Allah) tidak beranak dan tidak pula diperanakkan. Dan tidak ada sesuatu yang setara dengan Dia.",
    count: 1,
    source: "HR. Abu Dawud 1523 (Shahih)",
    status: "Al-Qur'an",
    note: "Setelah Subuh dan Maghrib dibaca 3x (HR. Abu Dawud 5082, Hasan).",
  },
  {
    id: "wirid-al-falaq",
    title: "Surat Al-Falaq",
    arabic:
      "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ ٱلنَّفَّـٰثَـٰتِ فِى ٱلْعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    latin:
      "Bismillahirrahmanirrahim. Qul a'uudzu birabbil-falaq. Min syarri maa khalaq. Wa min syarri ghaasiqin idzaa waqab. Wa min syarrin-naffaatsaati fil-'uqad. Wa min syarri haasidin idzaa hasad.",
    translation:
      "Dengan menyebut nama Allah yang Maha Pengasih lagi Maha Penyayang. Katakanlah, 'Aku berlindung kepada Tuhan yang menguasai subuh (fajar), dari kejahatan (makhluk yang) Dia ciptakan, dan dari kejahatan malam apabila telah gelap gulita, dan dari kejahatan (perempuan-perempuan) penyihir yang meniup pada buhul-buhul (talinya), dan dari kejahatan orang yang dengki apabila dia dengki.'",
    count: 1,
    source: "HR. Abu Dawud 1523 (Shahih)",
    status: "Al-Qur'an",
    note: "Setelah Subuh dan Maghrib dibaca 3x (HR. Abu Dawud 5082, Hasan).",
  },
  {
    id: "wirid-an-nas",
    title: "Surat An-Nas",
    arabic:
      "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ مَلِكِ ٱلنَّاسِ إِلَـٰهِ ٱلنَّاسِ مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ",
    latin:
      "Bismillahirrahmanirrahim. Qul a'uudzu birabbin-naas. Malikin-naas. Ilaahin-naas. Min syarril-waswaasil-khannaas. Alladzii yuwaswisu fii shuduurin-naas. Minal-jinnati wan-naas.",
    translation:
      "Dengan menyebut nama Allah yang Maha Pengasih lagi Maha Penyayang. Katakanlah, 'Aku berlindung kepada Tuhannya manusia, Raja manusia, sembahan manusia, dari kejahatan (bisikan) setan yang bersembunyi, yang membisikkan (kejahatan) ke dalam dada manusia, dari (golongan) jin dan manusia.'",
    count: 1,
    source: "HR. Abu Dawud 1523 (Shahih)",
    status: "Al-Qur'an",
    note: "Setelah Subuh dan Maghrib dibaca 3x (HR. Abu Dawud 5082, Hasan).",
  },
  {
    id: "wirid-a-inni",
    title: "Doa Penutup: Mohon Pertolongan Beribadah",
    arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    latin: "Allaahumma a'innii 'alaa dzikrika, wa syukrika, wa husni 'ibaadatik.",
    translation:
      "Ya Allah, tolonglah aku untuk mengingat-Mu, bersyukur kepada-Mu, dan beribadah kepada-Mu dengan sebaik-baiknya.",
    count: 1,
    source: "HR. Abu Dawud 1522",
    status: "Shahih",
    note: "Wasiat Nabi ﷺ kepada Mu'adz bin Jabal: jangan tinggalkan doa ini setiap selesai salat.",
  },
];

// ---------- Grup Dzikir dan Wirid (Adam 2026-11-20) ----------
// Menggantikan 10 entri "Doa Setelah Salat ..." di katalog Doa Harian
// (dihapus dari lib/doa-katalog/ibadah.ts): wirid dan dzikir pagi/petang
// kini tinggal di grup ini. Sumber tiap bacaan:
// - Wirid sesudah salat: HR. Muslim 591-597, Bukhari 844, Abu Dawud 1522-1523
// - Dzikir Pagi: Al-Ma'tsurat (Hasan al-Banna), teks Sonora.id
// - Dzikir Petang: Hisnul Muslim (Sya'id bin Ali bin Wahf al-Qahthani),
//   teks HijrahApp (hijrahapp.org/dzikir-petang)
// - Doa Setelah Shalat: contoh Mung Media, diverifikasi ke sumber tepercaya
//   (lihat catatan per item; redaksi shalawat contoh yang belum terverifikasi
//   diganti redaksi standar — lihat note pada item doa-shalawat).

export type DzikirWiridEntry = {
  slug: string;
  label: string;
  desc: string;
};

export const DZIKIR_WIRID_MENU: DzikirWiridEntry[] = [
  { slug: "wirid", label: "Dzikir Setelah Shalat Fardlu", desc: "Wirid berurutan sesudah salat fardu · 13 bacaan" },
  { slug: "dzikir-pagi", label: "Dzikir Pagi", desc: "Al-Ma'tsurat pagi · 20 bacaan" },
  { slug: "dzikir-petang", label: "Dzikir Petang", desc: "Al-Ma'tsurat petang · 17 bacaan" },
];

// Teks Quran dipakai ulang dari data yang sudah terverifikasi di aplikasi
// (Ayat Kursi dari TAHLIL_STEPS; tiga surah dari WIRID_SESUDAH_SHALAT
// yang teks Arabnya sudah dicocokkan byte-per-byte dengan Quran.com API v4).
const WIRID_IKHLAS = WIRID_SESUDAH_SHALAT.find((w) => w.id === "wirid-al-ikhlas")!;
const WIRID_FALAQ = WIRID_SESUDAH_SHALAT.find((w) => w.id === "wirid-al-falaq")!;
const WIRID_NAS = WIRID_SESUDAH_SHALAT.find((w) => w.id === "wirid-an-nas")!;

export const DZIKIR_PAGI: WiridItem[] = [
  {
    id: "pagi-taawudz",
    title: "Ta'awudz",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    latin: "A'udzu billahi minasy-syaithanir-rajim.",
    translation: "Aku berlindung kepada Allah dari godaan setan yang terkutuk.",
    count: 1,
    source: "QS. An-Nahl: 98",
    status: "Al-Qur'an",
  },
  {
    id: "pagi-ayat-kursi",
    title: "Ayat Kursi (Al-Baqarah 255)",
    arabic: AYAT_KURSI_STEP.arabic,
    latin: AYAT_KURSI_STEP.latin,
    translation: AYAT_KURSI_STEP.translation,
    count: 1,
    source: "HR. al-Hakim (1:562), dinilai shahih oleh al-Albani",
    status: "Shahih",
    note: "Siapa membacanya ketika pagi, ia dilindungi (oleh Allah dari berbagai gangguan) hingga petang.",
  },
  {
    id: "pagi-al-ikhlas",
    title: "Surat Al-Ikhlas",
    arabic: WIRID_IKHLAS.arabic,
    latin: WIRID_IKHLAS.latin,
    translation: WIRID_IKHLAS.translation,
    count: 3,
    source: "HR. Abu Dawud 5082, Hasan",
    status: "Al-Qur'an",
    note: "Dibaca 3x pagi dan petang; siapa mengucapkannya masing-masing tiga kali, segala sesuatu dicukupkan untuknya.",
  },
  {
    id: "pagi-al-falaq",
    title: "Surat Al-Falaq",
    arabic: WIRID_FALAQ.arabic,
    latin: WIRID_FALAQ.latin,
    translation: WIRID_FALAQ.translation,
    count: 3,
    source: "HR. Abu Dawud 5082, Hasan",
    status: "Al-Qur'an",
    note: "Dibaca 3x pagi dan petang; siapa mengucapkannya masing-masing tiga kali, segala sesuatu dicukupkan untuknya.",
  },
  {
    id: "pagi-an-nas",
    title: "Surat An-Nas",
    arabic: WIRID_NAS.arabic,
    latin: WIRID_NAS.latin,
    translation: WIRID_NAS.translation,
    count: 3,
    source: "HR. Abu Dawud 5082, Hasan",
    status: "Al-Qur'an",
    note: "Dibaca 3x pagi dan petang; siapa mengucapkannya masing-masing tiga kali, segala sesuatu dicukupkan untuknya.",
  },
  {
    id: "pagi-asbahna",
    title: "Asbahna wa Asbahal-Mulku Lillah",
    arabic:
      "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَـهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرُ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِيْ هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوْذُ بِكَ مِنْ شَرِّ مَا فِيْ هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوْذُ بِكَ مِنَ الْكَسَلِ وَسُوْءِ الْكِبَرِ، رَبِّ أَعُوْذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
    latin:
      "Ash-bahnaa wa ash-bahal mulku lillah walhamdulillah, laa ilaha illallah wahdahu laa syarika lah, lahul mulku walahul hamdu wa huwa 'ala kulli syai-in qodir. Robbi as-aluka khoiro maa fii hadzal yaum wa khoiro maa ba'dahu, wa a'udzu bika min syarri maa fii hadzal yaum wa syarri maa ba'dahu. Robbi a'udzu bika minal kasali wa su-il kibar. Robbi a'udzu bika min 'adzabin fin naari wa 'adzabin fil qobri.",
    translation:
      "Kami telah memasuki waktu pagi dan kerajaan hanya milik Allah, segala puji bagi Allah. Tidak ada ilah (yang berhak disembah) kecuali Allah semata, tiada sekutu bagi-Nya. Milik Allah kerajaan dan bagi-Nya pujian. Dia-lah Yang Mahakuasa atas segala sesuatu. Wahai Rabbku, aku mohon kepada-Mu kebaikan di hari ini dan kebaikan sesudahnya. Aku berlindung kepada-Mu dari kejahatan hari ini dan kejahatan sesudahnya. Wahai Rabbku, aku berlindung kepada-Mu dari kemalasan dan kejelekan di hari tua. Wahai Rabbku, aku berlindung kepada-Mu dari siksaan di neraka dan siksaan di alam kubur.",
    count: 1,
    source: "HR. Muslim 2723",
    status: "Shahih",
  },
  {
    id: "pagi-bika-asbahna",
    title: "Allahumma Bika Asbahna",
    arabic:
      "اَللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوْتُ وَإِلَيْكَ النُّشُوْرُ",
    latin:
      "Allahumma bika ash-bahnaa wa bika amsaynaa wa bika nahyaa wa bika namuutu wa ilaikan nusyuur.",
    translation:
      "Ya Allah, dengan rahmat dan pertolongan-Mu kami memasuki waktu pagi, dan dengan rahmat dan pertolongan-Mu kami memasuki waktu petang. Dengan rahmat dan pertolongan-Mu kami hidup dan dengan kehendak-Mu kami mati. Dan kepada-Mu kebangkitan (bagi semua makhluk).",
    count: 1,
    source: "HR. Tirmidzi 3391; Abu Dawud 5068",
    status: "Shahih",
  },
  {
    id: "pagi-sayyidul-istighfar",
    title: "Sayyidul Istighfar",
    arabic:
      "اَللَّهُمَّ أَنْتَ رَبِّيْ لاَ إِلَـهَ إِلاَّ أَنْتَ، خَلَقْتَنِيْ وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوْذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوْءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوْءُ بِذَنْبِيْ فَاغْفِرْ لِيْ فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوْبَ إِلاَّ أَنْتَ.",
    latin:
      "Allahumma anta robbii laa ilaha illa anta, kholaqtanii wa anaa 'abduka wa anaa 'ala 'ahdika wa wa'dika mas-tatho'tu. A'udzu bika min syarri maa shona'tu. Abu-u laka bi ni'matika 'alayya wa abu-u bi dzambii. Fagh-firlii fainnahu laa yagh-firudz dzunuuba illa anta.",
    translation:
      "Ya Allah, Engkau adalah Rabbku, tidak ada ilah yang berhak disembah kecuali Engkau, Engkaulah yang menciptakanku. Aku adalah hamba-Mu. Aku akan setia pada perjanjianku pada-Mu (yaitu aku akan mentauhidkan-Mu) semampuku dan aku yakin akan janji-Mu (berupa surga untukku). Aku berlindung kepada-Mu dari kejelekan yang kuperbuat. Aku mengakui nikmat-Mu kepadaku dan aku mengakui dosaku. Oleh karena itu, ampunilah aku. Sesungguhnya tiada yang mengampuni dosa kecuali Engkau.",
    count: 1,
    source: "HR. Bukhari 6306",
    status: "Shahih",
    note: "Siapa mengucapkannya di siang hari dengan penuh keyakinan lalu mati pada hari itu sebelum petang, ia termasuk penghuni surga.",
  },
  {
    id: "pagi-usyhiduka",
    title: "Allahumma Inni Asbahtu Usyhiduka",
    arabic:
      "اَللَّهُمَّ إِنِّيْ أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلاَئِكَتَكَ وَجَمِيْعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللهُ لاَ إِلَـهَ إِلاَّ أَنْتَ وَحْدَكَ لاَ شَرِيْكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُوْلُكَ",
    latin:
      "Allahumma inni ash-bahtu usy-hiduka wa usy-hidu hamalata 'arsyika wa malaa-ikatak wa jami'a kholqik, annaka antallahu laa ilaha illa anta wahdaka laa syariika lak, wa anna Muhammadan 'abduka wa rosuuluk.",
    translation:
      "Ya Allah, sesungguhnya aku di waktu pagi ini mempersaksikan Engkau, malaikat yang memikul 'Arsy-Mu, malaikat-malaikat dan seluruh makhluk-Mu, bahwa sesungguhnya Engkau adalah Allah, tiada ilah yang berhak disembah kecuali Engkau semata, tiada sekutu bagi-Mu dan sesungguhnya Muhammad adalah hamba dan utusan-Mu.",
    count: 4,
    source: "HR. Abu Dawud 5069",
    status: "Hasan",
  },
  {
    id: "pagi-afwa",
    title: "Allahumma Inni As'alukal-'Afwa wal-'Afiyah",
    arabic:
      "اَللَّهُمَّ إِنِّيْ أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَاْلآخِرَةِ، اَللَّهُمَّ إِنِّيْ أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِيْنِيْ وَدُنْيَايَ وَأَهْلِيْ وَمَالِيْ اللَّهُمَّ اسْتُرْ عَوْرَاتِى وَآمِنْ رَوْعَاتِى. اَللَّهُمَّ احْفَظْنِيْ مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِيْ، وَعَنْ يَمِيْنِيْ وَعَنْ شِمَالِيْ، وَمِنْ فَوْقِيْ، وَأَعُوْذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِيْ",
    latin:
      "Allahumma innii as-alukal 'afwa wal 'aafiyah fid dunyaa wal aakhiroh. Allahumma innii as-alukal 'afwa wal 'aafiyah fii diinii wa dun-yaya wa ahlii wa maalii. Allahumas-tur 'awrootii wa aamin row'aatii. Allahummahfazh-nii mim bayni yadayya wa min kholfii wa 'an yamiinii wa 'an syimaalii wa min fawqii wa a'udzu bi 'azhomatik an ughtala min tahtii.",
    translation:
      "Ya Allah, sesungguhnya aku memohon kebajikan dan keselamatan di dunia dan akhirat. Ya Allah, sesungguhnya aku memohon kebajikan dan keselamatan dalam agama, dunia, keluarga dan hartaku. Ya Allah, tutupilah auratku (aib dan sesuatu yang tidak layak dilihat orang) dan tenteramkanlah aku dari rasa takut. Ya Allah, peliharalah aku dari muka, belakang, kanan, kiri dan atasku. Aku berlindung dengan kebesaran-Mu, agar aku tidak disambar dari bawahku.",
    count: 1,
    source: "HR. Abu Dawud 5074",
    status: "Shahih",
    note: "Rasulullah ﷺ tidak pernah meninggalkan doa ini di pagi dan petang hari.",
  },
  {
    id: "pagi-alimal-ghaib",
    title: "Allahumma 'Alimal-Ghaibi wasy-Syahadah",
    arabic:
      "اَللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَاْلأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيْكَهُ، أَشْهَدُ أَنْ لاَ إِلَـهَ إِلاَّ أَنْتَ، أَعُوْذُ بِكَ مِنْ شَرِّ نَفْسِيْ، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِيْ سُوْءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ",
    latin:
      "Allahumma 'aalimal ghoybi wasy syahaadah faathiros samaawaati wal ardh. Robba kulli syai-in wa maliikah. Asyhadu alla ilaha illa anta. A'udzu bika min syarri nafsii wa min syarrisy syaythooni wa syirkihi, wa an aqtarifa 'alaa nafsii suu-an aw ajurrohu ilaa muslim.",
    translation:
      "Ya Allah, Yang Maha Mengetahui yang ghaib dan yang nyata, wahai Rabb pencipta langit dan bumi, Rabb segala sesuatu dan yang merajainya. Aku bersaksi bahwa tidak ada ilah yang berhak disembah kecuali Engkau. Aku berlindung kepada-Mu dari kejahatan diriku, setan dan balatentaranya (godaan untuk berbuat syirik pada Allah), dan aku (berlindung kepada-Mu) dari berbuat kejelekan terhadap diriku atau menyeretnya kepada seorang muslim.",
    count: 1,
    source: "HR. Tirmidzi 3392; Abu Dawud 5067",
    status: "Shahih",
  },
  {
    id: "pagi-bismillahilladzi",
    title: "Bismillahilladzi La Yadhurru",
    arabic:
      "بِسْمِ اللَّهِ الَّذِى لاَ يَضُرُّ مَعَ اسْمِهِ شَىْءٌ فِى الأَرْضِ وَلاَ فِى السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    latin:
      "Bismillahilladzi laa yadhurru ma'asmihi syai-un fil ardhi wa laa fis samaa' wa huwas samii'ul 'aliim.",
    translation:
      "Dengan nama Allah yang bila disebut, segala sesuatu di bumi dan langit tidak akan berbahaya, Dia-lah Yang Maha Mendengar lagi Maha Mengetahui.",
    count: 3,
    source: "HR. Abu Dawud 5088; Tirmidzi 3388",
    status: "Hasan",
    note: "Siapa membacanya tiga kali di pagi dan tiga kali di petang hari, tidak ada bahaya yang tiba-tiba mencelakainya.",
  },
  {
    id: "pagi-radhiitu",
    title: "Radhiitu Billahi Rabba",
    arabic:
      "رَضِيْتُ بِاللهِ رَبًّا، وَبِاْلإِسْلاَمِ دِيْنًا، وَبِمُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
    latin:
      "Rodhiitu billaahi robbaa wa bil-islaami diinaa, wa bi-muhammadin shallallaahu 'alaihi wa sallama nabiyya.",
    translation:
      "Aku ridha Allah sebagai Rabb, Islam sebagai agama dan Muhammad shallallahu 'alaihi wa sallam sebagai nabi.",
    count: 3,
    source: "HR. Abu Dawud 5072; Tirmidzi 3389",
    status: "Hasan",
  },
  {
    id: "pagi-ya-hayyu",
    title: "Ya Hayyu Ya Qayyum",
    arabic:
      "يَا حَيُّ يَا قَيُّوْمُ بِرَحْمَتِكَ أَسْتَغِيْثُ، وَأَصْلِحْ لِيْ شَأْنِيْ كُلَّهُ وَلاَ تَكِلْنِيْ إِلَى نَفْسِيْ طَرْفَةَ عَيْنٍ",
    latin:
      "Yaa Hayyu Yaa Qoyyum, bi-rohmatika as-taghiits, wa ash-lih lii sya'nii kullahu wa laa takilnii ilaa nafsii thorfata 'ainin.",
    translation:
      "Wahai Rabb Yang Maha Hidup, wahai Rabb Yang Berdiri Sendiri (tidak butuh segala sesuatu), dengan rahmat-Mu aku minta pertolongan, perbaikilah segala urusanku dan jangan diserahkan kepadaku sekali pun sekejap mata (tanpa mendapat pertolongan dari-Mu).",
    count: 1,
    source: "HR. al-Hakim (1:545), dinilai hasan oleh al-Albani",
    status: "Hasan",
    note: "Dzikir ini diajarkan Nabi ﷺ kepada Fathimah untuk diamalkan pagi dan petang. Sebagian redaksi menambah 'abadan' di akhir.",
  },
  {
    id: "pagi-fithrah",
    title: "Asbahna 'ala Fithratil-Islam",
    arabic:
      "أَصْبَحْنَا عَلَى فِطْرَةِ اْلإِسْلاَمِ وَعَلَى كَلِمَةِ اْلإِخْلاَصِ، وَعَلَى دِيْنِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِيْنَا إِبْرَاهِيْمَ، حَنِيْفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِيْنَ",
    latin:
      "Ash-bahnaa 'ala fithrotil islaam wa 'alaa kalimatil ikhlaash, wa 'alaa diini nabiyyinaa Muhammadin shallallahu 'alaihi wa sallam, wa 'alaa millati abiina Ibraahiima haniifam muslimaaw wa maa kaana minal musyrikin.",
    translation:
      "Di waktu pagi kami memegang agama Islam, kalimat ikhlas (kalimat syahadat), agama Nabi kami Muhammad shallallahu 'alaihi wa sallam, dan agama bapak kami Ibrahim, yang berdiri di atas jalan yang lurus, muslim dan tidak tergolong orang-orang musyrik.",
    count: 1,
    source: "HR. Ahmad",
    status: "Hasan",
    special: "Khusus pagi",
  },
  {
    id: "pagi-subhanallah",
    title: "Subhanallahi wa Bihamdihi",
    arabic: "سُبْحَانَ اللهِ وَبِحَمْدِهِ",
    latin: "Subhanallah wa bi-hamdih.",
    translation: "Maha Suci Allah, aku memuji-Nya.",
    count: 100,
    source: "HR. Muslim 2692; Bukhari 6405",
    status: "Shahih",
    note: "Siapa mengucapkannya 100x pagi dan petang, tidak ada yang datang pada hari kiamat dengan amalan lebih baik darinya, kecuali yang mengucapkan semisal atau lebih.",
  },
  {
    id: "pagi-tahlil-100",
    title: "La Ilaha Illallah",
    arabic:
      "لاَ إِلَـهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرُ",
    latin:
      "Laa ilaha illallah wahdahu laa syarika lah, lahul mulku walahul hamdu wa huwa 'ala kulli syai-in qodiir.",
    translation:
      "Tidak ada ilah yang berhak disembah selain Allah semata, tidak ada sekutu bagi-Nya. Bagi-Nya kerajaan dan segala pujian. Dia-lah yang berkuasa atas segala sesuatu.",
    count: 100,
    source: "HR. Bukhari 3293; Muslim 2691",
    status: "Shahih",
    note: "Dianjurkan 100x dalam sehari; minimal 10x pagi dan petang (10x: dicatat 10 kebaikan, dihapus 10 kesalahan, seperti memerdekakan 10 budak, dilindungi dari setan hingga petang).",
  },
  {
    id: "pagi-adada-khalqihi",
    title: "Subhanallahi wa Bihamdihi 'Adada Khalqihi",
    arabic:
      "سُبْحَانَ اللهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ",
    latin:
      "Subhanallah wa bi-hamdih, 'adada kholqih wa ridhoo nafsih. wa zinata 'arsyih, wa midaada kalimaatih.",
    translation:
      "Maha Suci Allah, aku memuji-Nya sebanyak makhluk-Nya, sejauh kerelaan-Nya, seberat timbangan 'Arsy-Nya dan sebanyak tinta tulisan kalimat-Nya.",
    count: 3,
    source: "HR. Muslim 2726",
    status: "Shahih",
    special: "Khusus pagi",
  },
  {
    id: "pagi-ilman-nafian",
    title: "Doa Ilmu yang Bermanfaat",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    latin:
      "Allaahumma innii as'aluka 'ilman naafi'an, wa rizqan thayyiban, wa 'amalan mutaqabbalaa.",
    translation:
      "Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang baik, dan amal yang diterima.",
    count: 1,
    source: "HR. Ibnu Majah 925",
    status: "Shahih",
    special: "Setelah Subuh",
  },
  {
    id: "pagi-istighfar",
    title: "Astaghfirullah wa Atubu Ilaih",
    arabic: "أَسْتَغْفِرُ اللهَ وَأَتُوْبُ إِلَيْهِ",
    latin: "Astaghfirullah wa atuubu ilaih.",
    translation: "Aku memohon ampun kepada Allah dan bertobat kepada-Nya.",
    count: 100,
    source: "HR. Bukhari 6307; Muslim 2702",
    status: "Shahih",
    note: "Dibaca 100x dalam sehari.",
  },
];

export const DZIKIR_PETANG: WiridItem[] = [
  {
    id: "petang-taawudz",
    title: "Ta'awudz",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    latin: "A'udzu billahi minasy-syaithanir-rajim.",
    translation: "Aku berlindung kepada Allah dari godaan setan yang terkutuk.",
    count: 1,
    source: "QS. An-Nahl: 98",
    status: "Al-Qur'an",
  },
  {
    id: "petang-ayat-kursi",
    title: "Ayat Kursi (Al-Baqarah 255)",
    arabic: AYAT_KURSI_STEP.arabic,
    latin: AYAT_KURSI_STEP.latin,
    translation: AYAT_KURSI_STEP.translation,
    count: 1,
    source: "HR. al-Hakim (1:562), dinilai shahih oleh al-Albani",
    status: "Shahih",
    note: "Siapa membacanya ketika petang, ia dilindungi (oleh Allah dari berbagai gangguan) hingga pagi.",
  },
  {
    id: "petang-al-ikhlas",
    title: "Surat Al-Ikhlas",
    arabic: WIRID_IKHLAS.arabic,
    latin: WIRID_IKHLAS.latin,
    translation: WIRID_IKHLAS.translation,
    count: 3,
    source: "HR. Abu Dawud 5082, Hasan",
    status: "Al-Qur'an",
    note: "Dibaca 3x pagi dan petang; siapa mengucapkannya masing-masing tiga kali, segala sesuatu dicukupkan untuknya.",
  },
  {
    id: "petang-al-falaq",
    title: "Surat Al-Falaq",
    arabic: WIRID_FALAQ.arabic,
    latin: WIRID_FALAQ.latin,
    translation: WIRID_FALAQ.translation,
    count: 3,
    source: "HR. Abu Dawud 5082, Hasan",
    status: "Al-Qur'an",
    note: "Dibaca 3x pagi dan petang; siapa mengucapkannya masing-masing tiga kali, segala sesuatu dicukupkan untuknya.",
  },
  {
    id: "petang-an-nas",
    title: "Surat An-Nas",
    arabic: WIRID_NAS.arabic,
    latin: WIRID_NAS.latin,
    translation: WIRID_NAS.translation,
    count: 3,
    source: "HR. Abu Dawud 5082, Hasan",
    status: "Al-Qur'an",
    note: "Dibaca 3x pagi dan petang; siapa mengucapkannya masing-masing tiga kali, segala sesuatu dicukupkan untuknya.",
  },
  {
    id: "petang-amsaina",
    title: "Amsaina wa Amsal-Mulku Lillah",
    arabic:
      "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
    latin:
      "Amsaynaa wa amsal mulku lillah walhamdulillah, laa ilaha illallah wahdahu laa syarika lah, lahul mulku walahul hamdu wa huwa 'ala kulli syai-in qodir. Robbi as-aluka khoiro maa fii hadzihil lailah wa khoiro maa ba'dahaa, wa a'udzu bika min syarri maa fii hadzihil lailah wa syarri maa ba'dahaa. Robbi a'udzu bika minal kasali wa suu-il kibar. Robbi a'udzu bika min 'adzabin fin naari wa 'adzabin fil qobri.",
    translation:
      "Kami telah memasuki waktu petang dan kerajaan hanya milik Allah, segala puji bagi Allah. Tidak ada ilah (yang berhak disembah) kecuali Allah semata, tiada sekutu bagi-Nya. Milik Allah kerajaan dan bagi-Nya pujian. Dia-lah Yang Mahakuasa atas segala sesuatu. Wahai Rabbku, aku mohon kepada-Mu kebaikan di malam ini dan kebaikan sesudahnya. Aku berlindung kepada-Mu dari kejahatan malam ini dan kejahatan sesudahnya. Wahai Rabbku, aku berlindung kepada-Mu dari kemalasan dan kejelekan di hari tua. Wahai Rabbku, aku berlindung kepada-Mu dari siksaan di neraka dan siksaan di kubur.",
    count: 1,
    source: "HR. Muslim 2723",
    status: "Shahih",
  },
  {
    id: "petang-bika-amsaina",
    title: "Allahumma Bika Amsaina",
    arabic:
      "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
    latin:
      "Allahumma bika amsaynaa wa bika ash-bahnaa wa bika nahyaa wa bika namuutu wa ilaikal mashiir.",
    translation:
      "Ya Allah, dengan rahmat dan pertolongan-Mu kami memasuki waktu petang, dan dengan rahmat dan pertolongan-Mu kami memasuki waktu pagi. Dengan rahmat dan pertolongan-Mu kami hidup dan dengan kehendak-Mu kami mati. Dan kepada-Mu tempat kembali (bagi semua makhluk).",
    count: 1,
    source: "HR. Tirmidzi 3391; Abu Dawud 5068",
    status: "Shahih",
  },
  {
    id: "petang-sayyidul-istighfar",
    title: "Sayyidul Istighfar",
    arabic:
      "اَللَّهُمَّ أَنْتَ رَبِّيْ لاَ إِلَـهَ إِلاَّ أَنْتَ، خَلَقْتَنِيْ وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوْذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوْءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوْءُ بِذَنْبِيْ فَاغْفِرْ لِيْ فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوْبَ إِلاَّ أَنْتَ.",
    latin:
      "Allahumma anta robbii laa ilaha illa anta, kholaqtanii wa anaa 'abduka wa anaa 'ala 'ahdika wa wa'dika mas-tatho'tu. A'udzu bika min syarri maa shona'tu. Abu-u laka bi ni'matika 'alayya wa abu-u bi dzambii. Fagh-firlii fainnahu laa yagh-firudz dzunuuba illa anta.",
    translation:
      "Ya Allah, Engkau adalah Rabbku, tidak ada ilah yang berhak disembah kecuali Engkau, Engkaulah yang menciptakanku. Aku adalah hamba-Mu. Aku akan setia pada perjanjianku pada-Mu (yaitu aku akan mentauhidkan-Mu) semampuku dan aku yakin akan janji-Mu (berupa surga untukku). Aku berlindung kepada-Mu dari kejelekan yang kuperbuat. Aku mengakui nikmat-Mu kepadaku dan aku mengakui dosaku. Oleh karena itu, ampunilah aku. Sesungguhnya tiada yang mengampuni dosa kecuali Engkau.",
    count: 1,
    source: "HR. Bukhari 6306",
    status: "Shahih",
    note: "Siapa mengucapkannya di malam hari dengan penuh keyakinan lalu mati sebelum pagi, ia termasuk penghuni surga.",
  },
  {
    id: "petang-afini",
    title: "Allahumma 'Afini fi Badani",
    arabic:
      "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ",
    latin:
      "Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi bashori, lailahailla anta. Allahumma inni a'udzubika minal kufri wal faqori, wa a'udzubika min 'adzabil qobri, lailahailla anta.",
    translation:
      "Ya Allah, selamatkanlah tubuhku (dari penyakit dan dari apa yang tidak aku inginkan). Ya Allah, selamatkanlah pendengaranku (dari penyakit dan maksiat atau dari apa yang tidak aku inginkan). Ya Allah, selamatkanlah penglihatanku, tidak ada Ilah yang berhak diibadahi dengan benar kecuali Engkau. Ya Allah, sesungguhnya aku berlindung kepada-Mu dari kekufuran dan kefakiran. Aku berlindung kepada-Mu dari siksa kubur, tidak ada Ilah yang berhak diibadahi dengan benar kecuali Engkau.",
    count: 3,
    source: "HR. Abu Dawud 5090",
    status: "Hasan",
  },
  {
    id: "petang-afwa",
    title: "Allahumma Inni As'alukal-'Afwa wal-'Afiyah",
    arabic:
      "اَللَّهُمَّ إِنِّيْ أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَاْلآخِرَةِ، اَللَّهُمَّ إِنِّيْ أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِيْنِيْ وَدُنْيَايَ وَأَهْلِيْ وَمَالِيْ اللَّهُمَّ اسْتُرْ عَوْرَاتِى وَآمِنْ رَوْعَاتِى. اَللَّهُمَّ احْفَظْنِيْ مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِيْ، وَعَنْ يَمِيْنِيْ وَعَنْ شِمَالِيْ، وَمِنْ فَوْقِيْ، وَأَعُوْذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِيْ",
    latin:
      "Allahumma innii as-alukal 'afwa wal 'aafiyah fid dunyaa wal aakhiroh. Allahumma innii as-alukal 'afwa wal 'aafiyah fii diinii wa dun-yaya wa ahlii wa maalii. Allahumas-tur 'awrootii wa aamin row'aatii. Allahummahfazh-nii mim bayni yadayya wa min kholfii wa 'an yamiinii wa 'an syimaalii wa min fawqii wa a'udzu bi 'azhomatik an ughtala min tahtii.",
    translation:
      "Ya Allah, sesungguhnya aku memohon kebajikan dan keselamatan di dunia dan akhirat. Ya Allah, sesungguhnya aku memohon kebajikan dan keselamatan dalam agama, dunia, keluarga dan hartaku. Ya Allah, tutupilah auratku (aib dan sesuatu yang tidak layak dilihat orang) dan tenteramkanlah aku dari rasa takut. Ya Allah, peliharalah aku dari muka, belakang, kanan, kiri dan atasku. Aku berlindung dengan kebesaran-Mu, agar aku tidak disambar dari bawahku.",
    count: 1,
    source: "HR. Abu Dawud 5074",
    status: "Shahih",
    note: "Rasulullah ﷺ tidak pernah meninggalkan doa ini di pagi dan petang hari.",
  },
  {
    id: "petang-alimal-ghaib",
    title: "Allahumma 'Alimal-Ghaibi wasy-Syahadah",
    arabic:
      "اَللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَاْلأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيْكَهُ، أَشْهَدُ أَنْ لاَ إِلَـهَ إِلاَّ أَنْتَ، أَعُوْذُ بِكَ مِنْ شَرِّ نَفْسِيْ، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِيْ سُوْءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ",
    latin:
      "Allahumma 'aalimal ghoybi wasy syahaadah faathiros samaawaati wal ardh. Robba kulli syai-in wa maliikah. Asyhadu alla ilaha illa anta. A'udzu bika min syarri nafsii wa min syarrisy syaythooni wa syirkihi, wa an aqtarifa 'alaa nafsii suu-an aw ajurrohu ilaa muslim.",
    translation:
      "Ya Allah, Yang Maha Mengetahui yang ghaib dan yang nyata, wahai Rabb pencipta langit dan bumi, Rabb segala sesuatu dan yang merajainya. Aku bersaksi bahwa tidak ada ilah yang berhak disembah kecuali Engkau. Aku berlindung kepada-Mu dari kejahatan diriku, setan dan balatentaranya (godaan untuk berbuat syirik pada Allah), dan aku (berlindung kepada-Mu) dari berbuat kejelekan terhadap diriku atau menyeretnya kepada seorang muslim.",
    count: 1,
    source: "HR. Tirmidzi 3392; Abu Dawud 5067",
    status: "Shahih",
  },
  {
    id: "petang-bismillahilladzi",
    title: "Bismillahilladzi La Yadhurru",
    arabic:
      "بِسْمِ اللَّهِ الَّذِى لاَ يَضُرُّ مَعَ اسْمِهِ شَىْءٌ فِى الأَرْضِ وَلاَ فِى السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    latin:
      "Bismillahilladzi laa yadhurru ma'asmihi syai-un fil ardhi wa laa fis samaa' wa huwas samii'ul 'aliim.",
    translation:
      "Dengan nama Allah yang bila disebut, segala sesuatu di bumi dan langit tidak akan berbahaya, Dia-lah Yang Maha Mendengar lagi Maha Mengetahui.",
    count: 3,
    source: "HR. Abu Dawud 5088; Tirmidzi 3388",
    status: "Hasan",
    note: "Siapa membacanya tiga kali di pagi dan tiga kali di petang hari, tidak ada bahaya yang tiba-tiba mencelakainya.",
  },
  {
    id: "petang-radhiitu",
    title: "Radhiitu Billahi Rabba",
    arabic:
      "رَضِيْتُ بِاللهِ رَبًّا، وَبِاْلإِسْلاَمِ دِيْنًا، وَبِمُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
    latin:
      "Rodhiitu billaahi robbaa wa bil-islaami diinaa, wa bi-muhammadin shallallaahu 'alaihi wa sallama nabiyya.",
    translation:
      "Aku ridha Allah sebagai Rabb, Islam sebagai agama dan Muhammad shallallahu 'alaihi wa sallam sebagai nabi.",
    count: 3,
    source: "HR. Abu Dawud 5072; Tirmidzi 3389",
    status: "Hasan",
  },
  {
    id: "petang-ya-hayyu",
    title: "Ya Hayyu Ya Qayyum",
    arabic:
      "يَا حَيُّ يَا قَيُّوْمُ بِرَحْمَتِكَ أَسْتَغِيْثُ، وَأَصْلِحْ لِيْ شَأْنِيْ كُلَّهُ وَلاَ تَكِلْنِيْ إِلَى نَفْسِيْ طَرْفَةَ عَيْنٍ",
    latin:
      "Yaa Hayyu Yaa Qoyyum, bi-rohmatika as-taghiits, wa ash-lih lii sya'nii kullahu wa laa takilnii ilaa nafsii thorfata 'ainin.",
    translation:
      "Wahai Rabb Yang Maha Hidup, wahai Rabb Yang Berdiri Sendiri (tidak butuh segala sesuatu), dengan rahmat-Mu aku minta pertolongan, perbaikilah segala urusanku dan jangan diserahkan kepadaku sekali pun sekejap mata (tanpa mendapat pertolongan dari-Mu).",
    count: 1,
    source: "HR. al-Hakim (1:545), dinilai hasan oleh al-Albani",
    status: "Hasan",
    note: "Dzikir ini diajarkan Nabi ﷺ kepada Fathimah untuk diamalkan pagi dan petang.",
  },
  {
    id: "petang-subhanallah",
    title: "Subhanallahi wa Bihamdihi",
    arabic: "سُبْحَانَ اللهِ وَبِحَمْدِهِ",
    latin: "Subhanallah wa bi-hamdih.",
    translation: "Maha Suci Allah, aku memuji-Nya.",
    count: 100,
    source: "HR. Muslim 2692; Bukhari 6405",
    status: "Shahih",
    note: "Siapa mengucapkannya 100x pagi dan petang, tidak ada yang datang pada hari kiamat dengan amalan lebih baik darinya, kecuali yang mengucapkan semisal atau lebih.",
  },
  {
    id: "petang-tahlil-100",
    title: "La Ilaha Illallah",
    arabic:
      "لاَ إِلَـهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرُ",
    latin:
      "Laa ilaha illallah wahdahu laa syarika lah, lahul mulku walahul hamdu wa huwa 'ala kulli syai-in qodiir.",
    translation:
      "Tidak ada ilah yang berhak disembah selain Allah semata, tidak ada sekutu bagi-Nya. Bagi-Nya kerajaan dan segala pujian. Dia-lah yang berkuasa atas segala sesuatu.",
    count: 100,
    source: "HR. Bukhari 3293; Muslim 2691",
    status: "Shahih",
    note: "Dianjurkan 100x dalam sehari; minimal 10x pagi dan petang (10x: dicatat 10 kebaikan, dihapus 10 kesalahan, seperti memerdekakan 10 budak, dilindungi dari setan hingga petang).",
  },
  {
    id: "petang-audzu-kalimatillah",
    title: "A'udzu bi Kalimatillah",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    latin: "A'udzu bikalimaatillahit-taammaati min syarri maa kholaq.",
    translation:
      "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan makhluk yang diciptakan-Nya.",
    count: 3,
    source: "HR. Ahmad (2:290), dinilai shahih oleh Syu'aib al-Arnauth",
    status: "Shahih",
    special: "Khusus petang",
    note: "Siapa mengucapkannya di petang hari, niscaya tidak ada racun atau binatang yang mencelakakannya di malam itu.",
  },
];

// ---------- Doa Setelah Shalat Fardhu (tombol Doa di bawah wirid) ----------
// Mengikuti contoh "DOA SETELAH SHOLAT" (Mung Media) yang dikirim Adam
// 2026-11-20 09:32 WIB; tiap bagian diverifikasi ke sumber tepercaya.
// Contoh terpotong di tengah kalimat — kelanjutan lengkap diambil dari
// sumber yang sama (lihat note pada item doa-taqabbal).

export const DOA_SETELAH_SHALAT: WiridItem[] = [
  {
    id: "doa-taawudz-bismillah",
    title: "Ta'awudz dan Bismillah",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ، بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
    latin: "A'udzu billahi minasy-syaithanir-rajim. Bismillahir-rahmanir-rahim.",
    translation:
      "Aku berlindung kepada Allah dari godaan setan yang terkutuk. Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang.",
    count: 1,
    source: "QS. An-Nahl: 98",
    status: "Al-Qur'an",
  },
  {
    id: "doa-shalawat",
    title: "Shalawat",
    arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ",
    latin: "Allahumma shalli wa sallim 'ala sayyidina Muhammadin wa 'ala alihi wa shahbihi ajma'in.",
    translation:
      "Ya Allah, limpahkanlah shalawat dan salam kepada junjungan kami Muhammad, serta kepada seluruh keluarga dan sahabat beliau.",
    count: 1,
    source: "QS. Al-Ahzab: 56; HR. Muslim",
    status: "Shahih",
    note: "Redaksi dalam contoh (Mung Media) berbunyi '...wa 'ala alihi wa shahbihi wat-tabi'ina wa barik wa sallim ajma'in' — redaksi persis itu belum terverifikasi dari sumber tepercaya dalam pengerjaan ini, sehingga dipakai redaksi shalawat standar yang terverifikasi ini.",
  },
  {
    id: "doa-munjiat",
    title: "Shalawat Munjiat",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْآفَاتِ، وَتَقْضِي لَنَا بِهَا جَمِيعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ، وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ",
    latin:
      "Allahumma shalli 'ala sayyidina Muhammadin shalatan tunjina biha min jami'il-ahwali wal-afat, wa taqdhi lana biha jami'al-hajat, wa tuthahhiruna biha min jami'is-sayyi'at, wa tarfa'una biha 'indaka a'lad-darajat, wa tuballighuna biha aqshal-ghayat min jami'il-khairati fil-hayati wa ba'dal-mamat.",
    translation:
      "Ya Allah, limpahkanlah shalawat kepada junjungan kami Nabi Muhammad, suatu shalawat yang dengannya Engkau menyelamatkan kami dari segala ketakutan dan bencana, dan dengannya Engkau memenuhi segala hajat kami, dan dengannya Engkau menyucikan kami dari segala dosa, dan dengannya Engkau mengangkat kami ke derajat yang paling tinggi di sisi-Mu, dan dengannya Engkau menyampaikan kami kepada tujuan-tujuan tertinggi dari segala kebaikan, di dunia maupun setelah kematian.",
    count: 1,
    source: "Shalawat susunan ulama; dinukil as-Sakhawi dalam al-Qaul al-Badi'",
    status: "Doa umum",
  },
  {
    id: "doa-hamdalah",
    title: "Puji-pujian (Hamdalah)",
    arabic:
      "الْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ، حَمْدَ الشَّاكِرِيْنَ حَمْدَ النَّاعِمِيْنَ، حَمْدًا يُّوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيْدَهُ، يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِيْ لِجَلَالِ وَجْهِكَ وَعَظِيْمِ سُلْطَانِكَ",
    latin:
      "Alhamdulillahi rabbil-'alamin, hamdasy-syakirin, hamdan-na'imin, hamdan yuwafi ni'amahu wa yukafi'u mazidah, ya rabbana lakal-hamdu kama yanbaghi li jalali wajhika wa 'azhimi sulthanik.",
    translation:
      "Segala puji bagi Allah, Tuhan semesta alam, sebagaimana orang-orang yang bersyukur dan orang yang memperoleh nikmat sama memuji, dengan pujian yang sesuai dengan nikmat-Nya dan memungkinkan ditambah nikmat-Nya. Tuhan kami, hanya bagi-Mu segala puji, sebagaimana yang patut terhadap kemuliaan-Mu dan keagungan-Mu.",
    count: 1,
    source: "NU Online (LBM PBNU) — doa tahlil",
    status: "Doa umum",
  },
  {
    id: "doa-berlindung",
    title: "Doa Berlindung",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ وَالْجُبْنِ وَالْهَرَمِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ",
    latin:
      "Allahumma inni a'udzu bika minal-'ajzi wal-kasali wal-jubni wal-harami wal-bukhli, wa a'udzu bika min 'adzabil-qabri wa min fitnatil-mahya wal-mamat.",
    translation:
      "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari kelemahan, kemalasan, ketakutan, kejelekan di waktu tua, dan kekikiran. Dan aku berlindung kepada-Mu dari siksa kubur dan dari fitnah kehidupan dan kematian.",
    count: 1,
    source: "HR. Muslim 2706; Bukhari 6367",
    status: "Shahih",
  },
  {
    id: "doa-taqabbal",
    title: "Doa Terimalah Amal Kami",
    arabic:
      "اللَّهُمَّ رَبَّنَا تَقَبَّلْ مِنَّا صَلَاتَنَا وَصِيَامَنَا وَرُكُوعَنَا وَسُجُودَنَا وَقُعُودَنَا وَتَضَرُّعَنَا وَتَخَشُّعَنَا وَتَعَبُّدَنَا وَتَمِّمْ تَقْصِيرَنَا يَا اللَّهُ يَا رَبَّ الْعَالَمِينَ",
    latin:
      "Allahumma rabbana taqabbal minna shalatana wa shiyamana wa ruku'ana wa sujudana wa qu'udana wa tadharr'u'ana wa takhasy-syu'ana wa ta'abbudana wa tammim taqshirana ya Allah ya rabbal-'alamin.",
    translation:
      "Ya Allah, ya Tuhan kami, terimalah shalat kami, puasa kami, rukuk kami, sujud kami, duduk kami, kerendahan diri kami, kekhusyukan kami, pengabdian kami, dan sempurnakanlah kekurangan kami, ya Allah, Tuhan semesta alam.",
    count: 1,
    source: "Doa umum — diamalkan umat Islam Indonesia setelah shalat",
    status: "Doa umum",
    note: "Contoh terpotong di '...wa takhasy-syu'ana...'; kelanjutan lengkapnya: '...wa ta'abbudana wa tammim taqshirana ya Allah ya rabbal-'alamin'.",
  },
];

// ---------- Doa Tahlil / Doa Arwah (NU Online) ----------
// Sumber: NU Online, "Surat Yasin, Susunan Tahlil Singkat, dan Doa Arwah"
// (LBM PBNU, 11 Juni 2019). Dibaca setelah rangkaian tahlil selesai.
export type DoaTahlilPart = {
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  /** Bentuk perempuan (kata ganti "ha") — dipakai B.b.12 doa tahlil lengkap bila nama yang didoakan perempuan. */
  arabicFemale?: string;
  latinFemale?: string;
  translationFemale?: string;
};

export const DOA_TAHLIL: DoaTahlilPart[] = [
  {
    title: "Pembuka: Ta'awudz, Basmalah, Hamdalah dan Shalawat",
    arabic:
      "أَعُوْذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ، بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ، الْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ، حَمْدَ الشَّاكِرِيْنَ حَمْدَ النَّاعِمِيْنَ، حَمْدًا يُّوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيْدَهُ، يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِيْ لِجَلَالِ وَجْهِكَ وَعَظِيْمِ سُلْطَانِكَ، اللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَّعَلَى اٰلِ سَيِّدِنَا مُحَمَّدٍ",
    latin:
      "A'udzubillahi minasy-syaithanir-rajim, bismillahirrahmanirrahim, alhamdulillahi rabbil-'alamin, hamdasy-syakirin, hamdan-na'imin, hamdan yuwafi ni'amahu wa yukafi'u mazidah, ya rabbana lakal-hamdu kama yanbaghi li jalali wajhika wa 'azhimi sulthanik, Allahumma shalli 'ala sayyidina Muhammadin wa 'ala ali sayyidina Muhammadin.",
    translation:
      "Aku berlindung kepada Allah dari setan yang terkutuk. Dengan nama Allah yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam, sebagaimana orang-orang yang bersyukur dan orang yang memperoleh nikmat sama memuji, dengan pujian yang sesuai dengan nikmat-Nya dan memungkinkan ditambah nikmat-Nya. Tuhan kami, hanya bagi-Mu segala puji, sebagaimana yang patut terhadap kemuliaan-Mu dan keagungan-Mu. Ya Allah, limpahkanlah rahmat dan keselamatan kepada penghulu kami Nabi Muhammad dan kepada keluarganya.",
  },
  {
    title: "Mengirim Pahala Bacaan",
    arabic:
      "اَللّٰهُمَّ تَقَبَّلْ وَأَوْصِلْ ثَوَابَ مَا قَرَاْنَاهُ مِنَ الْقُرْآنِ الْعَظِيْمِ وَمَا هَلَّلْنَا وَمَا سَبَّحْنَا وَمَا اسْتَغْفَرْنَا وَمَا صَلَّيْنَا عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ هَدِيَّةً وَاصِلَةً وَرَحْمَةً نَازِلَةً وَبَرَكَةً شَامِلَةً إِلَى حَضَرَةِ حَبِيْبِنَا وَشَفِيْعِنَا وَقُرَّةِ أَعْيُنِنَا سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، وَإِلَى جَمِيْعِ إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِيْنَ وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِيْنَ وَالصَّحَابَةِ وَالتَّابِعِيْنَ وَالْعُلَمَاءِ الْعَامِلِيْنَ وَالْمُصَنِّفِيْنَ الْمُخْلِصِيْنَ وَجَمِيْعِ الْمُجَاهِدِيْنَ فِي سَبِيْلِ اللهِ رَبِّ الْعَلَمِيْنَ وَالْمَلَائِكَةِ الْمُقَرَّبِيْن، خُصُوْصًا إِلَى سَيِّدِنَا الشَّيْخِ عَبْدِ الْقَادِرِ الْجِيْلَانِيّ، ثُمَّ إِلَى أَرْوَاحِ جَمِيْعِ أَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ مِنْ مَشَارِقِ الْأَرْضِ وَمَغَارِبِهَا بَرِّهَا وَبَحْرِهَا خُصُوْصًا إِلَى آبَائِنَا وَاُمَّهَاتِنَا وَأَجْدَادِنَا وَجَدَّاتِنَا، وَنَخَصُّ خَصُوْصًا إِلَى مَنِ اجْتَمَعْنَا هٰهُنَا بِسَبَبِهِ وَلِأَجْلِهِ",
    latin:
      "Allahumma taqabbal wa aushil tsawaba ma qara'nahu minal-qur'anil-'azhimi wa ma hallalna wa ma sabbahna wa mastaghfarna wa ma shallaina 'ala sayyidina Muhammadin shallallahu 'alaihi wa sallama hadiyyatan washilan wa rahmatan nazilan wa barakatan syamilatan ila hadrati habibina wa syafi'ina wa qurrati a'yunina sayyidina wa maulana Muhammadin shallallahu 'alaihi wa sallama, wa ila jami'i ikhwanihi minal-anbiya'i wal-mursalina wal-auliya'i wasy-syuhada'i wash-shalihina wash-shahabati wat-tabi'ina wal-'ulama'il-'amilina wal-mushannifinal-mukhlishina wa jami'il-mujahidina fi sabilillahi rabbil-'alamina wal-malaikatil-muqarrabin, khushushan ila sayyidinasy-syaikhi 'Abdil Qadir al-Jilani, tsumma ila arwahi jami'i ahlil-quburi minal-muslimina wal-muslimati wal-mu'minina wal-mu'minati min masyariqil-ardhi wa magharibiha barriha wa bahriha, khushushan ila aba'ina wa ummahatina wa ajdadina wa jaddatina, wa nakhushshu khushushan ila man ijtama'na hahuna bisababihi wa li ajlihi.",
    translation:
      "Ya Allah, terimalah dan sampaikanlah pahala ayat-ayat Al-Qur'an yang telah kami baca, tahlil kami, tasbih dan istighfar kami, dan bacaan shalawat kami kepada penghulu kami Nabi Muhammad SAW. Sebagai hadiah yang sampai, rahmat yang turun, dan berkah yang meliputi, kepada kekasih kami, penolong dan penyejuk mata kami, penghulu dan pemimpin kami, yaitu Nabi Muhammad SAW; kepada semua saudara beliau dari para nabi dan para utusan, kepada para wali, para syuhada, orang-orang saleh, para sahabat, dan tabi'in; kepada para ulama yang mengamalkan ilmunya, para penulis yang ikhlas, kepada semua pejuang di jalan Allah, Tuhan semesta alam; dan kepada para malaikat Muqarrabin, terutama Syekh Abdul Qadir al-Jilani; kemudian kepada arwah semua ahli kubur, Muslimin dan Muslimat, Mukminin dan Mukminat, dari Timur dan Barat, di darat dan di laut, terutama lagi kepada bapak-bapak kami, ibu-ibu kami, kakek-nenek kami, dan lebih terutama lagi kepada orang yang menyebabkan kami berkumpul di sini dan untuk keperluannya.",
  },
  {
    title: "Mohon Ampunan untuk Ahli Kubur",
    arabic:
      "اَللّٰهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ، اَللّٰهُمَّ أَنْزِلِ الرَّحْمَةَ وَالْمَغْفِرَةَ عَلَى أَهْلِ الْقُبُوْرِ مِنْ أَهْلِ لَا إِلٰهَ إِلَّا اللهُ مُحَمَّدٌ رَّسُوْلُ اللهِ",
    latin:
      "Allahummaghfir lahum warhamhum wa 'afihim wa'fu 'anhum, Allahumma anzilir-rahmata wal-maghfirata 'ala ahlil-quburi min ahli la ilaha illallahu Muhammadur-rasulullah.",
    translation:
      "Ya Allah, ampunilah mereka, kasihanilah mereka, sehatkanlah mereka, dan maafkanlah mereka. Ya Allah, turunkanlah rahmat dan ampunan kepada ahli kubur yang ahli mengucapkan 'La ilaha illallah, Muhammadur rasulullah' (Tidak ada tuhan selain Allah, Muhammad utusan Allah).",
  },
  {
    title: "Penutup",
    arabic:
      "رَبَّنَا أَرِنَا الْحَقَّ حَقًّا وَّارْزُقْنَا اتِّبَاعَهُ، وَأَرِنَا الْبَاطِلَ بَاطِلًا وَّارْزُقْنَا اجْتِنَابَهُ، رَبَّنَا اٰتِنَا فِي الدُّنْيَا حَسَنَةً وَّفِي الْآخِرَةِ حَسَنَةً وَّقِنَا عَذَابَ النَّارِ، سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَ وَسَلَامٌ عَلَى الْمُرْسَلِيْنَ وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَلَمِيْنَ، اَلْفَاتِحَة",
    latin:
      "Rabbana arinal-haqqa haqqan warzuqnat-tiba'ah, wa arinal-bathila bathilan warzuqnaj-tinabah. Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adzaban-nar. Subhana rabbika rabbil-'izzati 'amma yashifun, wa salamun 'alal-mursalin, wal-hamdulillahi rabbil-'alamin. Al-Fatihah.",
    translation:
      "Tuhan kami, tunjukkanlah kami kebenaran dengan jelas, jadikanlah kami pengikutnya; tunjukkanlah kami perkara batil dengan jelas, dan jadikanlah kami menjauhinya. Tuhan kami, berikanlah kami kebaikan di dunia dan kebaikan di akhirat, dan jagalah kami dari siksa api neraka. Maha Suci Tuhanmu, Tuhan yang Maha Mulia, dari sifat yang mereka berikan. Semoga keselamatan tetap tercurah kepada para utusan, dan segala puji bagi Allah, Tuhan semesta alam. Al-Fatihah.",
  },
];

// ---------- Doa Tahlil LENGKAP (NU Online / Kitab Majmu' Syarif) ----------
// Sumber: NU Online, "Susunan Bacaan Tahlil, Doa Arwah Lengkap, dan Terjemahannya"
// (Muhammad Syakir NF, 21 April 2023), butir 25-39 — rantai doa yang dibaca
// SETELAH tahlil lengkap selesai. Dibaca lewat reproduksi Laduni.id + Scribd.
// Latin = transliterasi penyusun (sumber tidak memberi Latin); terjemahan dari
// sumber. Bagian 7-12 memakai kata ganti tunggal "hu/ha" untuk almarhum yang
// didoakan (lihat fitur Ahli Kubur); bagian 12 punya bentuk laki-laki dan
// perempuan.
export const DOA_TAHLIL_LENGKAP: DoaTahlilPart[] = [
  {
    title: "Doa Tahlil (Pembuka Rantai Doa)",
    arabic:
      "الْحَمْدُ لِلهِ رَبِّ الْعَالَمِيْنَ حَمْدًا يُّوَافِى نِعَمَهُ وَيُكَافِىءُ مَزِيْدَهُ، يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِيْ لِجَلَالِ وَجْهِكَ وَعَظِيْمِ سُلْطَانِكَ، سُبْحَانَكَ لَا نُحْصِى ثَنَاءً عَلَيْكَ أَنْتَ كَمَا أَثْنَيْتَ عَلَى نَفْسِكَ، فَلَكَ الحَمْدُ قَبْلَ الرِّضَى وَلَكَ الحَمْدُ بَعْدَ الرِّضَى وَلَكَ الحَمْدُ إِذَا رَضِيْتَ عَنَّا دَائِمًا أَبَدًا",
    latin:
      "Alhamdulillahi rabbil-'alamin, hamdan yuwafi ni'amahu wa yukafi'u mazidah, ya rabbana lakal-hamdu kama yanbaghi li jalali wajhika wa 'azhimi sulthanik, subhanaka la nuhshi tsana'an 'alaika anta kama atsnaita 'ala nafsik, fa lakal-hamdu qabla ridha wa lakal-hamdu ba'dar-ridha wa lakal-hamdu idza radhita 'anna da'iman abada.",
    translation:
      "Segala puji bagi Allah, Tuhan seru sekalian alam sebagai pujian orang yang bersyukur, pujian orang yang memperoleh nikmat sama memuji, pujian yang memadai nikmat-Nya, dan pujian yang memungkinkan tambahannya. Tuhan kami, hanya bagi-Mu segala puji sebagaimana pujian yang layak bagi kemuliaan dan keagungan kekuasaan-Mu. Maha suci Engkau, kami tidak (dapat) menghitung pujian atas diri-Mu sebagaimana Kaupuji diri sendiri. Hanya bagi-Mu pujian sebelum ridha. Hanya bagi-Mu pujian setelah ridha. Hanya bagi-Mu pujian ketika Kau meridhai kami selamanya.",
  },
  {
    title: "Shalawat Zat Mukammalah",
    arabic:
      "اللَّهُمَّ صَلِّ علَى الذَّاتِ المُكَمَّلَةِ وَالرَّحْمَةِ المُنَزَّلَةِ سَيِّدِنَا مُحَمَّدٍ وَعَلَى اَلِهِ وَصَحْبِهِ وَسَلِّمْ\n\nوَصَلِّ اللَّهُمَّ عَلَيْهِ يَا ذَا البَهَاءِ وَالجَلَالِ بُكْرَةً وَأَصِيْلًا",
    latin:
      "Allahumma shalli 'aladz-dzatil-mukammalati war-rahmatil-munazzalati sayyidina Muhammadin wa 'ala alihi wa shahbihi wa sallim. Wa shalli Allahumma 'alaihi ya dzal-baha'i wal-jalali bukratan wa ashila.",
    translation:
      "Ya Allah, limpahkan shalawat dan salam untuk zat yang disempurnakan dan rahmat yang diturunkan, yaitu Nabi Muhammad SAW, keluarga, dan sahabatnya. Ya Allah, wahai zat yang indah dan agung, limpahkanlah shalawat kepada Nabi Muhammad SAW pada pagi dan sore hari.",
  },
  {
    title: "Doa Kebaikan Lahir Batin",
    arabic:
      "اللَّهُمَّ كَمَا خَصَّصْتَنَا بِكِتَابِكَ الكَرِيْمِ وَهَدَيْتَنَا إِلَى صِرَاطكَ المُسْتَقِيْمِ، وأَصْلِحْ بِهِ مِنَّا جَمِيْعَ مَا فَسَدَ، وَطَهِّرْ بِهِ مِنَّا مَا ظَهَرَ وَمَا بَطَنَ",
    latin:
      "Allahumma kama khashshashtana bi kitabikal-karimi wa hadaitana ila shirathikal-mustaqim, wa ashlih bihi minna jami'a ma fasad, wa thahhir bihi minna ma zhahara wa ma bathan.",
    translation:
      "Ya Allah, sebagaimana Kaumuliakan kami dengan Kitab suci-Mu yang mulia dan Kau tunjuki kami ke jalan yang lurus, maka berikanlah kemaslahatan untuk kami sebagai pengganti mafsadat dan sucikan kami dari kotoran yang tampak dan tersembunyi.",
  },
  {
    title: "Doa Keberkahan Al-Qur'an",
    arabic:
      "اللَّهُمَّ اشْرَحْ بِالقُرْآنِ صُدُوْرَنَا وَيَسِّرْ بِهِ أُمُوْرَنَا وَعَظِّمْ بِهِ أُجُوْرَنَا وَحَسِّنْ بِهِ أَخْلَاقَنَا وَوَسِّعْ بِهِ أَرْزَاقَنَا وَنَوِّرْ بِهِ قُبُوْرَنَا",
    latin:
      "Allahummasyrah bil-Qur'ani shudurana wa yassir bihi umurana wa 'azhzhim bihi ujurana wa hassin bihi akhlaqana wa wassi' bihi arzaqana wa nawwir bihi quburana.",
    translation:
      "Ya Allah, dengan Al-Qur'an lapangkanlah hati kami, mudahkan urusan kami, lipatgandakanlah pahala kami, perbaiki akhlak kami, luaskan rezeki kami, dan terangilah kubur kami.",
  },
  {
    title: "Doa Wahbah untuk Para Sahabat Rasul dan Wali Allah",
    arabic:
      "اللَّهُمَّ اجْعَلْ ثَوَاَبَ مَا قَرَأْنَاهُ وَبَرَكَةَ مَا تَلَوْنَاهُ وَصَلَّيْنَاهُ عَلَى نَبِيِّكَ مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَمَا هَلَلْنَا هَدِيَّةً بَالِغَةً وَرَحْمَةً مِنْكَ نَازِلَةً نُقَدِّمُهَا وَنُهْدِيْهَا اِلَى حَضَرَاتِ النَّبِيِّ الأَكْرَمِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، ثُمَّ اِلَى أَرْوَاحِ آبَائِهِ وَإِخْوَانِهِ مِنَ النَّبِيِّيْنَ وَالمُرْسَلِيْنَ وَإِلَى مَلَائِكَةِ اللهِ الْمُقَرَّبِيْنَ وَالكَرُّوْبِيِّيْنَ، وَاِلَى أَرْوَاحِ سَادَاتِنَا أَبِي بَكْرٍ وَعُمَرَ وَعُثْمَانَ وَعَلِيٍّ، وَإِلَى البَقِيَّةِ العَشْرَةِ المُبَشَّرَةِ بِالجَنَّةِ وَسَائِرِ الصَّحَابَةِ وَالقَرَابَةِ وَالتَّابِعِيْنَ وَإِلَى أَرْوَاحِ الحَسَنِ وَالحُسَيْنِ وَأُمِّهِمَا سَيِّدَتِنَا فَاطِمَةَ الزَّهْرَاءِ وَسَيِّدَتِنَا خَدِيْجَةَ الكُبْرَى وَسَيِّدِنَا حَمْزَةَ وَالعَبَّاسِ وَالشُّهَدَاءِ البَدْرِيِّيْنَ وَالأُحُدِيِّيْنَ وَإِلَى أَرْوَاحِ الخِضْرِ وَإِلْيَاسَ وَسَيِّدِنَا عَبْدِ اللهِ ابْنِ عَبَّاسٍ وَإِلَى أَرْوَاحِ الأَرْبَعَةِ الأَئِمَّةِ المُجْتَهِدِيْنَ وَمُقَلِّدِيْهِمْ فِي الدِّيْنِ وَإِلَى أَرْوَاحِ العُلَمَاءِ العَامِلِيْنَ وَالقُرَّاءِ وَأَئِمَّةِ الحَدِيْثِ وَالمُفَسِّرِيْنَ وَسَادَاتِنَا الصُّوْفِيَّةِ المُحَقِّقِيْنَ وَإِلَى رُوْحِ القُطْبِ الرَّبَّانِيِّ وَالعَارِفِ الصَّمَدَانِيِّ سَيِّدِيْ عَبْدِ القَادِرِ الجَيْلَانِيّ وَسَيِّدِيْ أَحْمَدَ البَدَوِيِّ وَسَيِّدِيْ أَحْمَدَ الرِّفَاعِيِّ وَسَيِّدِيْ إِبْرَاهِيْمَ الدَّسُوْقِيِّ وَسَيِّدِيْ أَبِي القَاسِمِ الجُنَيْدِ البَغْدَادِيِّ وَسَيِّدِيْ أَحْمَدَ ابْنِ عَلْوَانَ وَسَيِّدِيْ أَبِي طَالِبٍ المَكِّيِّ وَإِلَى أَرْوَاحِ كُلِّ وَلِيٍّ وَوَلِيَّةٍ لِلهِ مِنْ مَشَارِقِ الأَرْضِ وَمَغَارِبِهَا بَرِّهَا وَبَحْرِهَا أَيْنَمَا كَانُوْا وَكَانَ الكَائِنُ فِي عِلْمِكَ وَحَلَّتْ أَرْوَاحُهُمْ يَا رَبَّ العَالَمِيْنَ",
    latin:
      "Allahummaj'al tsawaba ma qara'nahu wa barakata ma talawnahu wa shallainahu 'ala nabiyyika Muhammadin shallallahu 'alaihi wa sallama wa ma hallalna hadiyyatan balighatan wa rahmatan minka nazilatan nuqaddimuha wa nuhdiha ila hadharatin-nabiyyil-akrami shallallahu 'alaihi wa sallama, tsumma ila arwahi aba'ihi wa ikhwanihi minan-nabiyyina wal-mursalina wa ila mala'ikatillahil-muqarrabina wal-karubiyyina, wa ila arwahi sadatina Abi Bakrin wa 'Umara wa 'Utsmana wa 'Aliyyin, wa ilal-baqiyyatil-'asyaratil-mubasysyarati bil-jannati wa sa'irish-shahabati wal-qarabati wat-tabi'ina wa ila arwahil-Hasani wal-Husaini wa ummihima sayyidatina Fathimataz-Zahra'i wa sayyidatina Khadijatal-Kubra wa sayyidina Hamzata wal-'Abbasi wasy-syuhada'il-Badriyyina wal-Uhudiyyina wa ila arwahil-Khidhri wa Ilyasa wa sayyidina 'Abdillahi ibni 'Abbasin wa ila arwahil-arba'atil-a'immatil-mujtahidina wa muqallidihim fid-din wa ila arwahil-'ulama'il-'amilina wal-qurra'i wa a'immatil-haditsi wal-mufassirina wa sadatinash-shufiyyatil-muhaqqiqina wa ila ruhil-quthbir-rabbaniyyi wal-'arifish-shamadaniyyi sayyidi 'Abdil-Qadiril-Jilani wa sayyidi Ahmad al-Badawi wa sayyidi Ahmad ar-Rifa'i wa sayyidi Ibrahim ad-Dasuqi wa sayyidi Abil-Qasimil-Junaidil-Baghdadi wa sayyidi Ahmad ibni 'Alwana wa sayyidi Abi Thalibil-Makki wa ila arwahi kulli waliyyin wa waliyyatin lillahi min masyariqil-ardhi wa magharibiha barriha wa bahriha ainama kanu wa kanal-ka'inu fi 'ilmika wa hallat arwahuhum ya rabbal-'alamin.",
    translation:
      "Ya Allah, jadikanlah pahala dan keberkahan bacaan kami, shalawat kami, dan tahlil kami sebagai hadiah yang sampai dan rahmat-Mu yang turun, yang kami persembahkan dan hadiahkan untuk Nabi Muhammad SAW termulia, arwah bapak moyangnya, saudaranya dari kalangan para nabi dan rasul, malaikat muqarrabin dan karubiyyin, pemimpin kami Abu Bakar RA, Umar RA, Ustman RA, Ali RA, sepuluh sahabat yang dijanjikan masuk surga, seluruh sahabat, kerabat, tabi'in, arwah Hasan, Husein, Ibu keduanya yaitu Sayyidah Fathimah Az-Zahra, Sayyidah Khadijah Al-Kubra, Sayyidina Hamzah, Abbas RA, syuhada Badar dan Uhud, arwah Khidhir, Ilyas, Sayyidina Abdullah bin Abbas RA, arwah empat imam mujtahid dan pengikut mereka perihal agama, arwah ulama, ahli qira'ah, imam hadits, mufasir, pemuka sufi ahli hakikat, roh quthub rabbani dan arif as-shamadani Syekh Abdul Qadir Al-Jailani, Sayyid Ahmad Badawi, Sayyid Ahmad Ar-Rifa'i, Sayyid Ibrahim Ad-Dasuqi, Sayyid Abul Qasim Al-Junaid Al-Baghdadi, Sayyid Ahmad bin Alwan, Sayyid Abu Thalib Al-Makki, seluruh wali Allah baik laki-laki dan perempuan dari Timur ke Barat baik di daratan maupun di lautan; di mana saja mereka dan roh mereka berada. Sementara semua yang ada berada dalam pengetahuan-Mu, wahai Tuhan sekalian alam.",
  },
  {
    title: "Doa untuk Arwah Penghuni Makam Mualla, Syubaikah, Baqi', dan Mereka yang Tidak Pernah Diziarahi",
    arabic:
      "وَإِلَى أَرْوَاحِ سَادَاتِنَا أَهْلِ المُعَلَّا وَالشُّبَيْكَةِ وَالبَقِيْعِ وَأَمْوَاتِ المُسْلِمِيْنَ كَافَّةً عَامَّةً وَفِي صَحَائِفِ مَنْ لَا زَائِرَ لَهُ وَلَا ذَاكِرَ لَهُ عُمَّ الجَمِيْعَ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِيْنَ",
    latin:
      "Wa ila arwahi sadatina ahlil-Mu'alla wasy-Syubaikati wal-Baqi'i wa amwatil-muslimina kaffatan 'ammatan wa fi shaha'ifi man la za'ira lahu wa la dzakira lahu, 'ummal-jami'a bi rahmatika ya arhamar-rahimin.",
    translation:
      "Dan kepada arwah pemimpin kami, yaitu ahli kubur Mualla, Syubaikah, Baqi', semua arwah umat Islam, dan pada lembaran ahli kubur yang tidak diziarahi dan tidak diingat, ratakanlah semuanya dengan rahmat-Mu, wahai zat yang maha penyayang.",
  },
  {
    title: "Doa Permohonan Rahmat Berkah Al-Qur'an",
    arabic:
      "اللَّهُمَّ ارْحَمْهُ بِالقُرْآنِ العَظِيْمِ رَحْمَةً وَاسِعَةً، وَاغْفِرْ لَهُ مَغْفِرَةً جَامِعَةً يَا مَالِكَ الدُّنْيَا وَالآخِرَةِ يَا رَبَّ العَالَمِيْنَ",
    latin:
      "Allahummarhamhu bil-Qur'anil-'azhimi rahmatan wasi'ah, waghfir lahu maghfiratan jami'ah, ya malikad-dunya wal-akhirati ya rabbal-'alamin.",
    translation:
      "Ya Allah, turunkanlah rahmat yang luas kepadanya (arwah ahli kubur) dengan berkat Al-Qur'an yang agung, ampunilah ia dengan ampunan yang luas, wahai Penguasa dunia dan akhirat, Tuhan sekalian alam.",
  },
  {
    title: "Doa Ketenteraman untuk Ahli Kubur",
    arabic:
      "اللَّهُمَّ أَنْزِلْ فِيْ قَبْرِهِ الرَّحْمَةَ وَالضِّيَاءَ وَالنُّوْرَ، وَالبَهْجَةَ وَالرَوْحَ وَالرَيْحَانَ وَالسُّرُوْرَ، مِنْ يَوْمِنَا هَذَا إِلَى يَوْمِ البَعْثِ وَالنُّشُوْرِ، إِنَّكَ مَلِكٌ رَبٌّ غَفُوْرٌ",
    latin:
      "Allahumma anzil fi qabrihir-rahmata wadh-dhiya'a wan-nura, wal-bahjata war-rauha war-raihana was-surura, min yaumina hadza ila yaumil-ba'tsi wan-nusyur, innaka malikun rabbun ghafur.",
    translation:
      "Ya Allah, turunkanlah di kuburnya (almarhum fulan) rahmat, sinar, cahaya, kegembiraan, kesenangan, keharuman, dan kebahagiaan sejak hari ini hingga hari kebangunan dan kebangkitan. Sungguh, Kau penguasa, tuhan yang maha pengampun.",
  },
  {
    title: "Doa Meminta Syafa'at Al-Qur'an",
    arabic:
      "اللَّهُمَّ اجْعَلِ القُرْآنَ العَظِيْمَ فِي قَبْرِهِ مُؤْنِسًا، وَفِي القِيَامَةِ شَافِعًا، وَفِي الحَشْرِ ضِيَاءً وَظِلًّا وَدَلِيْلًا، وَفِي المِيْزَانِ رَاجِحًا، وَعَلَى الصِّرَاطِ نُوْرًا وَقَائِدًا، وَعَنِ النَّارِ سِتْرًا وَحِجَابًا، وَفِي الجَنَّةِ رَفِيْقًا",
    latin:
      "Allahummaj'alil-Qur'anil-'azhima fi qabrihi mu'nisan, wa fil-qiyamati syafi'an, wa fil-hasyri dhiya'an wa zhillan wa dalila, wa fil-mizani rajihan, wa 'alash-shirathi nuran wa qa'idan, wa 'anin-nari sitran wa hijaban, wa fil-jannati rafiqa.",
    translation:
      "Ya Allah, jadikanlah Al-Qur'an di kuburnya sebagai teman, di Hari Kiamat sebagai pemberi syafaat, di tempat berkumpul (mahsyar) kelak sebagai sinar, naungan, dan petunjuk, di mizan sebagai pemberat timbangan amal baik, di sirath sebagai cahaya dan penuntun, dari api neraka sebagai tabir dan hijab, dan di surga sebagai kawan.",
  },
  {
    title: "Doa Pengantar untuk Penghuni Baru Kubur",
    arabic:
      "اللَّهُمَّ عَبْدُكَ وَابْنَ عَبْدَيْكَ خَرَجَ مِنْ رَّوْحِ الدُّنْيَا وَسَعَتِهَا وَمَحْبُوْبِهِ وَاَحِبَّائِهِ فِيْهَا اِلَى ظـُـلْمَةِ اْلقَبْرِ وَمَا هُوَ لَا قِيْهِ كـَانَ يَشْهَـدُ اَنْ لَا اِلَهَ اِلَّا اَنْتَ وَاَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُوْلـُـكَ وَاَنْتَ اَعْلَمُ بِهِ",
    latin:
      "Allahumma 'abduka wabnu 'abdaika kharaja min rauhid-dunya wa sa'atiha wa mahbubihi wa ahibba'ihi fiha ila zhulmatil-qabri wa ma huwa laqihi, kana yasyhadu an la ilaha illa anta wa anna Muhammadan 'abduka wa rasuluka wa anta a'lamu bihi.",
    translation:
      "Ya Allah, ini hamba-Mu dan anak dari kedua hamba-Mu. Ia keluar dari kebahagiaan dan keluasan dunia, orang yang dicintai, dan para kekasihnya di dunia menuju kegelapan kubur dan apa yang akan ia jumpai di dalamnya. Ia dulu pernah bersaksi bahwa tiada tuhan selain Engkau dan Nabi Muhammad SAW adalah hamba dan utusan-Mu. Kau pun lebih tahu akan hal ini.",
  },
  {
    title: "Doa Kelapangan Kubur",
    arabic:
      "اللَّهُمَّ اِنَّهُ نَزَلَ بِكَ وَاَنْتَ خَيْرُ مَنْزُوْلٍ بِهِ وَاَصْبَحَ فـَـقِـيْرًا اِلـَى رَحْمَتِكَ، وَاَنْتَ غَنِيٌّ عَنْ عَذَابِهِ وَقـَـدْ جِئْنَاكَ رَاغِبِيْنَ اِلـَـيْكَ شُفـَـعَاءَ لـَـهُ، اللـّٰهُمَّ اِنْ كَانَ مُحْسِنًا فَزِدْ فِيْ اِحْسَانِهِ وَاِنْ كـَانَ مُسِيْئًا فَتَجَاوَزْ عَنْهُ وَلـَـقـِّـهِ بِرَحْمَتِكَ رِضَاكَ وَقِهِ فِتْنَةَ اْلقـَـبْرِ وَعَــَذابَهُ وَافْسَحْ لـَـهُ فِيْ قـَــبْرِهِ وَجَافِ اْلاَرْضَ عَنْ جَنْبَيْهِ وَلـَــقـِّـهِ بِرَحْمَتِكَ اْلاَمْنَ مِنْ عَذَابِكَ حَتَّى تَبْعَثَــهُ آمِنًا اِلـَى جَنَّتِكَ بِرَحْمَتِكَ يَااَرْحَمَ الرَّاحِمِيْنَ",
    latin:
      "Allahumma innahu nazala bika wa anta khairu manzulim bihi wa ashbaha faqiran ila rahmatik, wa anta ghaniyyun 'an 'adzabihi wa qad ji'naka raghibina ilaika syufa'a'a lahu. Allahumma in kana muhsinan fa zid fi ihsanihi wa in kana musi'an fa tajawaz 'anhu wa laqqihi bi rahmatika ridhaka wa qihi fitnatal-qabri wa 'adzabahu waf-sah lahu fi qabrihi wa jafil-ardha 'an janbaihi wa laqqihi bi rahmatikal-amna min 'adzabika hatta tab'atsahu aminan ila jannatika bi rahmatika ya arhamar-rahimin.",
    translation:
      "Ya Allah, dia kembali kepada-Mu. Engkau adalah sebaik-baik tempat kembali. Ia membutuhkan rahmat-Mu. Sementara Engkau tidak perlu menyiksanya. Kami mendatangi-Mu seraya mengharap kepada-Mu agar dapat memberikan syafa'at baginya. Ya Allah, jika ia orang baik, maka tambahkanlah kebaikannya. Jika ia orang jahat, maka maafkanlah keburukannya. Pertemukan ia dan ridha-Mu berkat rahmat-Mu. Peliharalah ia dari fitnah dan azab kubur. Lapangkanlah kuburnya. Jauhkanlah dinding bumi dari kedua sisi badannya. Pertemukanlah ia dan keamanan berkat rahmat-Mu dari azab-Mu hingga Engkau membangkitkannya dalam keadaan aman menuju surga-Mu berkat rahmat-Mu, wahai Zat Yang Maha Pengasih.",
  },
  {
    title: "Doa untuk Ahli Kubur",
    arabic:
      "اللهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ",
    arabicFemale:
      "اللهُمَّ اغْفِرْ لَها وَارْحَمْها وَعَافِها وَاعْفُ عَنْها يَا رَبَّ العَالَمِيْنَ",
    latin: "Allahummaghfir lahu warhamhu wa 'afihi wa'fu 'anhu.",
    latinFemale:
      "Allahummaghfir laha warhamha wa 'afiha wa'fu 'anha ya rabbal-'alamin.",
    translation:
      "Ya Allah, ampunilah dirinya, kasihanilah dirinya, afiatkan dirinya, dan maafkanlah dirinya.",
    translationFemale:
      "Ya Allah, ampunilah dirinya, kasihanilah dirinya, afiatkan dirinya, dan maafkanlah dirinya, wahai Tuhan sekalian alam.",
  },
  {
    title: "Doa Khusus untuk Ahli Kubur yang Diziarahi",
    arabic:
      "وَاجْعَلِ اللهُمَّ ثَوَابًا مِثْلَ ثَوَابِ ذَالِكَ فِي صَحَائِفِنَا وَفِي صَحَائِفِ وَالِدِيْنَا وَمَشَائِخِنَا وَالسَّادَاتِ الحَاضِرِيْنَ وَوَالِدِيْهِمْ وَمَشَائِخِهِمْ خَاصَّةً وَإِلَى أَمْوَاتِ المُسْلِمِيْنَ عَامَّةً",
    latin:
      "Waj'alillahumma tsawaban mitsla tsawabi dzalika fi shaha'ifina wa fi shaha'ifi walidina wa masyayikhina was-sadatil-hadhirina wa walidihim wa masyayikhihim khasshatan wa ila amwatil-muslimina 'ammah.",
    translation:
      "Ya Allah, jadikanlah pahala ini sebagaimana pahala demikian yang tercatat pada lembaran kami, lembaran orang tua kami, guru kami, para pemuka yang hadir, orang tua mereka, dan guru mereka khususnya, dan arwah umat Islam secara umum.",
  },
  {
    title: "Doa agar Ingat dan Paham Al-Qur'an",
    arabic:
      "اللَّهُمَّ ذَكِّرْنَا مِنْهُ مَا نَسِيْنَا وَعَلِّمْنَاهُ مَا جَهِلْنَا وَارْزُقْنَا تِلَاوَتَهُ آنَاءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ، وَاجْعَلْهُ حُجَّةً لَّنَا وَلَا تَجْعَلْهُ حُجَّةً عَلَيْنَا",
    latin:
      "Allahumma dzakkirna minhu ma nasina wa 'allimnahu ma jahilna warzuqna tilawatahu ana'al-laili wa athrafan-nahar, waj'alhu hujjatan lana wa la taj'alhu hujjatan 'alaina.",
    translation:
      "Ya Allah, ingatkan kami ayat-ayat Al-Qur'an yang kami terlupa. Beritahukan kami sesuatu yang kami tidak ketahui. Anugerahkan kami kesempatan untuk membacanya sepanjang malam dan di tepi-tepi siang. Jadikanlah Al-Qur'an sebagai pembela kami. Jangan jadikan Al-Qur'an sebagai penghujat kami kelak.",
  },
  {
    title: "Doa Kemurahan dan Keridhaan Allah",
    arabic:
      "اللهُمَّ بِفَضْلِكَ عُمَّنَا، وَبِلُطْفِكَ حُفَّنَا، وَعَلَى الإِسْلَامِ وَالإِيْمَانِ جَمْعًا تَوَفَّنَا وَأَنْتَ رَاضٍ عَنَّا، وَاخْتِمْ بِالصَّالِحَاتِ أَعْمَالَنَا. رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ، بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِيْنَ، وَالحَمْدُ لِلهِ رَبِّ العَالَمِيْنَ",
    latin:
      "Allahumma bi fadhlika 'ummana, wa bi luthfika huffana, wa 'alal-islami wal-imani jam'an tawaffana wa anta radhin 'anna, wakhtim bish-shalihati a'malana. Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adzaban-nar, bi rahmatika ya arhamar-rahimin, wal-hamdu lillahi rabbil-'alamin.",
    translation:
      "Ya Allah, ratakanlah keutamaan-Mu. Selimuti kami dengan kelembutan-Mu. Atas Islam dan iman sekaligus, matikanlah kami sementara Kaumeridhai kami. Akhiri amal kami dengan kesalehan. Tuhan kami, berikanlah kami kebaikan di dunia, dan kebaikan di akhirat. Lindungilah kami dari siksa neraka, dengan rahmat-Mu wahai Tuhan maha penyayang. Segala puji bagi Allah, Tuhan sekalian alam.",
  },
];

// ---------- Doa Setelah Membaca Surat (Yasin, Al-Mulk, Al-Waqi'ah) ----------
// Sumber per bagian:
// - Yasin: PERSIS aplikasi Mung Media (referensi Adam, 2026-11-23)
//   — Basmalah di awal, دِيْنَنَا, urutan penutup "warzuqna" dulu
//   baru shalawat, tanpa "maulana". Keputusan final Adam 2026-11-24
//   00:22 ("Saya ingin persis punya mung media", "Pakai diinana").
//   CATATAN: cetakan Majmu' Syarif Kamil (Jumanatul 'Ali-ART Bandung
//   2007, hlm. 27) menulis أَدْيَانَنَا (adyanana, jamak); keduanya
//   beredar, maknanya sama — tapi aplikasi memakai versi Mung Media.
// - Al-Mulk: Kitab Al-Minahus Saniyah 'ala Al-Washiyah Al-Matbuliyah
//   (redaksi jamak "kami", sesuai mayoritas sumber).
// - Al-Waqi'ah: Kitab Khulashah Al-Madad An-Nabawi karya Habib Umar bin
//   Hafidz; juga Kitab Nubdzatul Anwar wa Fawaidul Akhyar hlm. 85.
// - Al-Kahf: susunan Al-Habib Abubakar al-Adni bin Ali al-Masyhur
//   (NU Online Jawa Barat).
// - Doa Khatam (versi pendek): "Allahummarhamni bil Qur'an" —
//   dibaca setelah khatam 30 juz, bukan doa surat tertentu.
// Teks Arab disalin dari sumber-sumber di atas; bukan karangan.
export const DOA_SETELAH_SURAT: DoaTahlilPart[] = [
  {
    title: "Doa Setelah Membaca Surat Yasin",
    arabic:
      "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ، اَللّٰهُمَّ إِنَّا نَسْتَحْفِظُكَ وَنَسْتَوْدِعُكَ دِيْنَنَا وَأَنْفُسَنَا وَأَهْلَنَا وَأَوْلَادَنَا وَأَمْوَالَنَا وَكُلَّ شَيْءٍ أَعْطَيْتَنَا. اَللّٰهُمَّ اجْعَلْنَا وَإِيَّاهُمْ فِي كَنَفِكَ وَأَمَانِكَ وَجِوَارِكَ وَعِيَاذِكَ مِنْ كُلِّ شَيْطَانٍ مَرِيدٍ وَجَبَّارٍ عَنِيدٍ وَذِي عَيْنٍ وَذِي بَغْيٍ وَمِنْ شَرِّ كُلِّ ذِي شَرٍّ إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. اَللّٰهُمَّ جَمِّلْنَا بِالْعَافِيَةِ وَالسَّلَامَةِ وَحَقِّقْنَا بِالتَّقْوَى وَالْاِسْتِقَامَةِ وَأَعِذْنَا مِنْ مُوجِبَاتِ النَّدَامَةِ إِنَّكَ سَمِيعُ الدُّعَاءِ. اَللّٰهُمَّ اغْفِرْ لَنَا وَلِوَالِدَيْنَا وَلِأَوْلَادِنَا وَلِمَشَايِخِنَا وَلِإِخْوَانِنَا فِي الدِّينِ وَلِأَصْحَابِنَا وَأَحْبَابِنَا وَلِمَنْ أَحَبَّنَا فِيكَ وَلِمَنْ أَحْسَنَ إِلَيْنَا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ وَالْمُسْلِمِينَ وَالْمُسْلِمَاتِ يَا رَبَّ الْعَالَمِينَ. وَارْزُقْنَا كَمَالَ الْمُتَابَعَةِ لَهُ ظَاهِرًا وَبَاطِنًا فِي عَافِيَةٍ وَسَلَامَةٍ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ. وَصَلِّ اللّٰهُمَّ عَلَى عَبْدِكَ وَرَسُولِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ",
    latin:
      "Bismillahirrahmanirrahim. Allahumma innaa nastahfidzhuka wa nastaudi'uka diinanaa wa anfusanaa wa ahlanaa wa aulaadanaa wa amwaalanaa wa kulla syai'in a'thaitanaa. Allahummaj'alnaa wa iyyaahum fii kanafika wa amaanika wa jiwaarika wa 'iyaadzika min kulli syaithaanim mariid wa jabbaarin 'aniid wa dzii 'ainin wa dzii baghyin wa min syarri kulli dzii syarrin innaka 'alaa kulli syai'in qadiir. Allahumma jammilnaa bil'aafiyati was salaamati wa haqqiqnaa bit taqwaa wal istiqaamati wa a'idznaa min muujibaatin nadaamati innaka samii'ud du'aa'i. Allahummaghfirlanaa wa li waalidiinaa wa li aulaadinaa wa li masyaayikhinaa wa li ikhwaaniaa fiddiini wa li ashhaabinaa wa ahbaabinaa wa liman ahabbanaa fiika wa liman ahsana ilainaa wa lil mukminiina wal mukminaati wal musliminiina wal muslimaati yaa rabbal 'aalamiin. Warzuqnaa kamaalal mutaaba'ati lahu dhaahiran wa baathinan fii 'aafiyatin wa salaamatin birahmatika yaa arhamar raahimiin. Washalli allahumma 'alaa 'abdika wa rasuulika sayyidinaa muhammadin wa 'alaa aalihi wa shahbihi wa sallam.",
    translation:
      "Dengan nama Allah yang Maha Pengasih lagi Maha Penyayang. Ya Allah, kami memohon penjagaan-Mu dan menitipkan kepada-Mu agama kami, diri kami, keluarga kami, anak-anak kami, harta benda kami, dan apa saja yang telah Engkau berikan kepada kami. Ya Allah, jadikanlah kami dan mereka dalam lindungan, keamanan, kedekatan, dan perlindungan-Mu dari godaan setan yang durhaka, orang yang kejam dan membangkang, dari pengaruh 'ain (mata jahat), dari kezaliman, dan dari kejahatan setiap orang yang berbuat jahat. Sesungguhnya Engkau Maha Kuasa atas segala sesuatu. Ya Allah, hiasilah kami dengan kesehatan dan keselamatan, wujudkanlah ketakwaan dan keistiqamahan dalam diri kami, lindungilah kami dari hal-hal yang menyebabkan penyesalan. Sesungguhnya Engkau Maha Mendengar doa. Ya Allah, ampunilah kami, kedua orang tua kami, anak-anak kami, guru-guru kami, saudara-saudara kami seagama, sahabat-sahabat kami, kekasih-kekasih kami, orang yang mengasihi kami karena Engkau, dan siapa saja yang berbuat baik kepada kami, orang-orang mukmin laki-laki dan perempuan, dan orang-orang muslim laki-laki dan perempuan, wahai Tuhan semesta alam. Dan limpahkanlah kepada kami kesempurnaan mengikuti ajarannya, lahir dan batin, dalam kesehatan dan keselamatan, dengan rahmat-Mu, wahai Yang Maha Penyayang di antara para penyayang. Ya Allah, limpahkanlah rahmat dan keselamatan kepada hamba dan utusan-Mu, junjungan kami Nabi Muhammad saw., beserta keluarga dan para sahabatnya.",
  },
  {
    title: "Doa Setelah Membaca Surat Al-Mulk",
    arabic:
      "اَللّٰهُمَّ اعْصِمْنَا بِالْإِسْلَامِ قَاعِدًا وَرَاقِدًا وَلَا تُشْمِتْ فِيْنَا عَدُوًّا وَلَا حَاسِدًا اَللّٰهُمَّ إِنَّا نَعُوْذُبِكَ مِنْ شَرِّ كُلِّ دَآبَّةٍ اَنْتَ اٰخِذٌ بِنَاصِيَتِهَا، وَنَسْئَلُكَ الْخَيْرَ الَّذِيْ بِيَدِكَ",
    latin:
      "Allahumma'shimnaa bil Islaami qoo'idan wa rooqidan walaa tusymit fiinaa 'aduwwan walaa haasidan. Allahumma innaa na'uudzu bika min syarri kulli daabbatin anta aakhidzun binaashiyatihaa wa nas-alukal khoirol ladzi biyadika.",
    translation:
      "Ya Allah, jagalah kami dengan tetap memeluk Islam, baik ketika duduk dan tidur. Janganlah Engkau bahagiakan hati musuh dan orang yang hasad kepada kami. Ya Allah, sesungguhnya kami memohon perlindungan kepada-Mu dari kejahatan setiap makhluk. Engkau adalah Dzat yang mengendalikan mereka. Dan kami memohon kepada-Mu kebaikan-kebaikan yang ada pada-Mu.",
  },
  {
    title: "Doa Setelah Membaca Surat Al-Waqi'ah (Bagian 1)",
    arabic:
      "اَللَّهُمَّ صُنْ وُجُوْهَنَا بِالْيَسَارِ، وَلَا تُوهِنَّا بِالْإِقْتَارِ، فَنَسْتَرْزِقَ طَالِبِيْ رِزْقِكَ، وَنَسْتَعْطِفَ شِرَارَ خَلْقِكَ، وَنَشْتَغِلَ بِحَمْدِ مَنْ أَعْطَانَا، وَنُبْتَلَى بِذَمِّ مَنْ مَنَعَنَا، وَأَنْتَ مِنْ وَرَاءِ ذَلِكَ كُلِّهِ أَهْلُ الْعَطَاءِ وَالْمَنْعِ. اَللَّهُمَّ كَمَا صُنْتَ وُجُوْهَنَا عَنِ السُّجُوْدِ إِلَّا لَكَ، فَصُنَّا عَنِ الْحَاجَةِ إِلَّا إِلَيْكَ، بِجُوْدِكَ وَكَرَمِكَ وَفَضْلِكَ، يَا أَرْحَمَ الرَّاحِمِيْنَ. أَغْنِنَا بِفَضْلِكَ عَمَّنْ سِوَاكَ. وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ",
    latin:
      "Allahumma shun wujuhana bil yasar, wa la tuwhinna bil iqtar, fanastarziqa thalibi rizqika, wa nasta'thifa syirara khalqika, wa nasytaghila bi-hamdi man a'thana, wa nubtala bi-dzammi man mana'ana, wa anta min wara'i dzalika kullihi ahlul 'atha'i wal man'i. Allahumma kama shunta wujuhana 'anis-sujudi illa laka, fashunna 'anil-hajati illa ilaika, bi-judika wa karamika wa fadhlika, yaa arhamar raahimiin (dibaca 3 kali). Aghninaa bifadhlika 'amman siwaaka. Wa shallallahu 'alaa sayyidinaa muhammadin wa 'alaa aalihi wa shahbihi wa sallam.",
    translation:
      "Ya Allah, jagalah wajah kami dengan kekayaan, dan jangan hinakan kami dengan kemiskinan sehingga kami harus mencari rezeki dari para pencari rezeki-Mu, dan minta dikasihani oleh manusia ciptaan-Mu yang berbudi buruk, dan sibuk memuji orang yang memberi kami dan tergoda untuk mengecam yang tidak mau memberi kami. Padahal Engkau di balik semua itu adalah yang berwenang untuk memberi atau tidak memberi. Ya Allah, sebagaimana Engkau menjaga wajah kami dari sujud kecuali kepada-Mu, maka jagalah kami dari keperluan selain kepada-Mu, dengan kedermawanan-Mu, kemurahan-Mu, dan karunia-Mu, wahai Yang Paling Penyayang di antara semua penyayang (dibaca 3 kali). Cukupkanlah kami dengan karunia-Mu dari siapa pun selain Engkau. Semoga Allah merahmati junjungan kami Nabi Muhammad beserta keluarganya dan para sahabatnya, juga semoga Allah memberi keselamatan.",
  },
  {
    title: "Doa Setelah Membaca Surat Al-Waqi'ah (Bagian 2 — Doa Pendek)",
    arabic:
      "اَللّٰهُمَّ إِنِّى أَسْأَلُكَ بِحَقِّ سُوْرَةِ الْوَاقِعَةِ وَأَسْرَارِهَا أَنْ تُيَسِّرَ لِىْ رِزْقِىْ كَمَا يَسَّرْتَهُ لِكَثِيْرٍ مِنْ خَلْقِكَ يَا أَللهُ يَا رَبَّ الْعَالَمِيْنَ",
    latin:
      "Allahumma inni as'aluka bihaqqi suuratil waaqi'ah wa asroorihaa an tuyassiro lii rizqii kamaa yassartahu likatsiirin min khalqika yaa Alloh yaa robbal 'aalamiin.",
    translation:
      "Ya Allah, sesungguhnya aku memohon kepada-Mu dengan kebenaran surat Waqiah dan rahasia-rahasianya, agar Engkau berkenan memudahkan rezekiku sebagaimana Engkau memudahkannya untuk kebanyakan makhluk-Mu, ya Allah, ya Tuhan semesta alam.",
  },
  {
    title: "Doa Setelah Membaca Surat Al-Kahf",
    arabic:
      "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ، اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ، اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ وَاٰلِهِ وَصَحْبِهِ وَسَلَّمَ، اَللّٰهُمَّ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، وَالْمَوَاهِبِ الْعِظَامِ، وَخَالِقِ الْحَلَالِ وَالْحَرَامِ، وَالْمُوَفِّقِ مَنْ يَشَاءُ مِنْ عِبَادِهِ إِلَى أَسْبَابِ وَمُوجِبَاتِ الْاِلْتِزَامِ. نَسْأَلُكَ اللّٰهُمَّ أَنْ تُحْيِيَنَا عَلَى الْإِسْلَامِ وَتُمِيتَنَا عَلَى الْإِيمَانِ وَتُرَقِّيَنَا بَيْنَهُمَا فِي مَرَاتِبِ الْإِحْسَانِ وَالْإِيقَانِ وَالْعِرْفَانِ يَا كَرِيمُ يَا مَنَّانُ. اَللّٰهُمَّ احْفَظْنَا مِنْ كُلِّ فِتْنَةٍ مُضِلَّةٍ وَاشْفِنَا مِنْ كُلِّ سَقَمٍ وَعِلَّةٍ وَاغْفِرْ لَنَا كُلَّ مَعْصِيَّةٍ وَزَلَّةٍ، وَثَبِّتْنَا عَلَى الْحَقِّ وَالْمِلَّةِ وَاجْعَلْ لَنَا مُذَكِّرًا وَمُعِينًا مِنْ عِبَادِكَ الْأَدِلَّةِ. وَإِذَا أَرَدْتَ بِعِبَادِكَ فِتْنَةً فَاقْبِضْنَا إِلَيْكَ غَيْرَ مَفْتُونِينَ، وَلَا الضَّالِّينَ، وَلَا مُضِلِّينَ بِمَنِّكَ وَكَرَمِكَ يَا أَرْحَمَ الرَّاحِمِينَ. اَللّٰهُمَّ اعْصِمْنَا بِفَضْلِكَ مِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ، وَمِنْ سُوءِ الْأَعْمَالِ وَفَسَادِ الْأَحْوَالِ، وَفُضُولِ الْأَقْوَالِ، وَاهْدِنَا لِمَا يُرْضِيكَ عَنَّا فِي كُلِّ حَالٍ، وَاخْتِمْ أَعْمَارَنَا بِالْحُسْنَى فِي خَيْرٍ وَعَافِيَةٍ وَسَلَامَةٍ يَا ذَا الْجَلَالِ. وَصَلَّى اللّٰهُ عَلَى سَيِّدِنَا وَنَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ",
    latin:
      "Bismillahirrahmanirrahim, alhamdulillahi rabbil 'alamin, Allahumma shalli 'ala sayyidina Muhammadin wa alihi wa shahbihi wa sallam. Allahumma yaa dzal jalaali wal ikraam, wal mawaahibil 'izhaam, wa khaaliqil halaali wal haraam, wal muwaffiqi man yasyaa-u min 'ibaadihi ilaa asbaabi wa muujibaatil iltizaam. Nas'alukallaahumma an tuhyiyanaa 'alal islaam, wa tumiitanaa 'alal iimaan, wa turaqqiyanaa bainahumaa fii maraatibil ihsaani wal iiqaani wal 'irfaani yaa kariimu yaa mannaan. Allahummahfazhnaa min kulli fitnatim mudhillah, wasyfinaa min kulli saqamin wa 'illah, waghfirlanaa kulla ma'shiyatin wa zallah, wa tsabbitnaa 'alal haqqi wal millah, waj'al lanaa mudzakkiran wa mu'iinan min 'ibaadikal adillah. Wa idzaa aradta bi'ibaadika fitnatan faqbidznaa ilaika ghaira maftuuniin, wa laadh dhaalliin, wa laa mudhilliin, bimannika wa karamika yaa arhamar raahimiin. Allahumma'shimnaa bifadhlika min fitnatil masiihid dajjaal, wa min suu'il a'maali wa fasaadil ahwaali, wa fudhuulil aqwaal, wahdinaa limaa yurdhiika 'annaa fii kulli haal, wakhtim a'maaranaa bil husnaa fii khairin wa 'aafiyatin wa salaamatin yaa dzal jalaal. Wa shallallaahu 'alaa sayyidinaa wa nabiyyinaa muhammadin wa 'alaa aalihi wa shahbihi wa sallam, walhamdulillaahi rabbil 'aalamiin.",
    translation:
      "Dengan menyebut nama Allah yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam. Ya Allah, limpahkanlah rahmat dan keselamatan kepada junjungan kami Nabi Muhammad, keluarga dan para sahabatnya. Ya Allah, wahai Dzat Pemilik keagungan dan kemuliaan, Pemilik anugerah yang agung, Pencipta perkara halal dan haram, serta Dzat yang memberi taufik kepada siapa saja yang Dia kehendaki di antara hamba-Nya menuju sebab dan kewajiban ketaatan. Kami memohon kepada-Mu, ya Allah, hidupkanlah kami di atas Islam, matikanlah kami dalam keadaan beriman, dan angkatlah derajat kami di antara keduanya menuju tingkatan ihsan, keyakinan yang mantap, dan makrifat, wahai Dzat Yang Mahamulia lagi Maha Pemberi anugerah. Ya Allah, lindungilah kami dari setiap fitnah yang menyesatkan, sembuhkanlah kami dari setiap penyakit dan kelemahan, ampunilah kami dari setiap maksiat dan kesalahan, tetapkanlah kami di atas kebenaran dan agama, dan jadikanlah bagi kami orang yang mengingatkan dan menolong dari hamba-hamba-Mu yang memberi petunjuk. Dan apabila Engkau menghendaki fitnah menimpa hamba-hamba-Mu, maka wafatkanlah kami kepada-Mu tanpa terkena fitnah, tidak tersesat, dan tidak menyesatkan, dengan anugerah dan kemurahan-Mu, wahai Yang Maha Penyayang. Ya Allah, lindungilah kami dengan karunia-Mu dari fitnah Dajjal, dari buruknya perbuatan, rusaknya keadaan, dan perkataan yang berlebihan, dan tunjukkanlah kami kepada apa yang Engkau ridai dari kami dalam setiap keadaan, dan akhirilah umur kami dengan kebaikan, dalam kebaikan, kesehatan, dan keselamatan, wahai Dzat Pemilik keagungan. Semoga Allah melimpahkan rahmat dan keselamatan kepada junjungan kami Nabi Muhammad, keluarga dan para sahabatnya, dan segala puji bagi Allah, Tuhan semesta alam.",
  },
  {
    title: "Doa Setelah Khatam Al-Qur'an (Versi Pendek)",
    arabic:
      "اَللّٰهُمَّ ارْحَمْنِي بِالْقُرْآنِ وَاجْعَلْهُ لِي إِمَامًا وَنُورًا وَهُدًى وَرَحْمَةً، اَللّٰهُمَّ ذَكِّرْنِي مِنْهُ مَا نَسِيْتُ وَعَلِّمْنِي مِنْهُ مَا جَهِلْتُ وَارْزُقْنِي تِلَاوَتَهُ آنَاءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ وَاجْعَلْهُ لِي حُجَّةً يَا رَبَّ الْعَالَمِينَ",
    latin:
      "Allahummarhamnii bil qur'aan, waj'alhu lii imaaman wa nuuran wa hudan wa rahmah. Allahumma dzakkirnii minhu maa nasiitu wa 'allimnii minhu maa jahiltu warzuqnii tilaawatahu aanaa-al laili wa athraafan nahaar, waj'alhu lii hujjatan yaa rabbal 'aalamiin.",
    translation:
      "Ya Allah, rahmatilah aku dengan Al-Qur'an. Jadikanlah ia sebagai pemimpin, cahaya, petunjuk, dan rahmat bagiku. Ya Allah, ingatkanlah aku atas apa yang terlupakan darinya. Ajarilah aku atas apa yang belum tahu darinya. Berikanlah aku kemampuan membacanya sepanjang malam dan ujung siang. Jadikanlah ia sebagai pembelaku, wahai Tuhan semesta alam.",
  },
];

export type AsmaulHusna = { no: number; arabic: string; latin: string; meaning: string };

export const ASMAUL_HUSNA: AsmaulHusna[] = [
  { no: 1, arabic: "اللَّهُ", latin: "Allah", meaning: "Nama Dzat yang disembah, Tuhan semesta alam" },
  { no: 2, arabic: "الرَّحْمَنُ", latin: "Ar-Rahman", meaning: "Yang Maha Pengasih" },
  { no: 3, arabic: "الرَّحِيمُ", latin: "Ar-Rahim", meaning: "Yang Maha Penyayang" },
  { no: 4, arabic: "الْمَلِكُ", latin: "Al-Malik", meaning: "Yang Maha Merajai" },
  { no: 5, arabic: "الْقُدُّوسُ", latin: "Al-Quddus", meaning: "Yang Maha Suci" },
  { no: 6, arabic: "السَّلَامُ", latin: "As-Salam", meaning: "Yang Maha Memberi Kesejahteraan" },
  { no: 7, arabic: "الْمُؤْمِنُ", latin: "Al-Mu'min", meaning: "Yang Maha Memberi Keamanan" },
  { no: 8, arabic: "الْمُهَيْمِنُ", latin: "Al-Muhaymin", meaning: "Yang Maha Memelihara" },
  { no: 9, arabic: "الْعَزِيزُ", latin: "Al-Aziz", meaning: "Yang Maha Perkasa" },
  { no: 10, arabic: "الْجَبَّارُ", latin: "Al-Jabbar", meaning: "Yang Maha Memaksa" },
  { no: 11, arabic: "الْمُتَكَبِّرُ", latin: "Al-Mutakabbir", meaning: "Yang Maha Megah" },
  { no: 12, arabic: "الْخَالِقُ", latin: "Al-Khaliq", meaning: "Yang Maha Pencipta" },
  { no: 13, arabic: "الْبَارِئُ", latin: "Al-Bari'", meaning: "Yang Maha Mengadakan" },
  { no: 14, arabic: "الْمُصَوِّرُ", latin: "Al-Mushawwir", meaning: "Yang Maha Membentuk Rupa" },
  { no: 15, arabic: "الْغَفَّارُ", latin: "Al-Ghaffar", meaning: "Yang Maha Pengampun" },
  { no: 16, arabic: "الْقَهَّارُ", latin: "Al-Qahhar", meaning: "Yang Maha Memaksa" },
  { no: 17, arabic: "الْوَهَّابُ", latin: "Al-Wahhab", meaning: "Yang Maha Pemberi Karunia" },
  { no: 18, arabic: "الرَّزَّاقُ", latin: "Ar-Razzaq", meaning: "Yang Maha Pemberi Rezeki" },
  { no: 19, arabic: "الْفَتَّاحُ", latin: "Al-Fattah", meaning: "Yang Maha Pembuka Rahmat" },
  { no: 20, arabic: "الْعَلِيمُ", latin: "Al-Alim", meaning: "Yang Maha Mengetahui" },
  { no: 21, arabic: "الْقَابِضُ", latin: "Al-Qabid", meaning: "Yang Maha Menyempitkan" },
  { no: 22, arabic: "الْبَاسِطُ", latin: "Al-Basit", meaning: "Yang Maha Melapangkan" },
  { no: 23, arabic: "الْخَافِضُ", latin: "Al-Khafid", meaning: "Yang Maha Merendahkan" },
  { no: 24, arabic: "الرَّافِعُ", latin: "Ar-Rafi'", meaning: "Yang Maha Meninggikan" },
  { no: 25, arabic: "الْمُعِزُّ", latin: "Al-Mu'izz", meaning: "Yang Maha Memuliakan" },
  { no: 26, arabic: "الْمُذِلُّ", latin: "Al-Mudhill", meaning: "Yang Maha Menghinakan" },
  { no: 27, arabic: "السَّمِيعُ", latin: "As-Sami'", meaning: "Yang Maha Mendengar" },
  { no: 28, arabic: "الْبَصِيرُ", latin: "Al-Bashir", meaning: "Yang Maha Melihat" },
  { no: 29, arabic: "الْحَكَمُ", latin: "Al-Hakam", meaning: "Yang Maha Menetapkan Hukum" },
  { no: 30, arabic: "الْعَدْلُ", latin: "Al-Adl", meaning: "Yang Maha Adil" },
  { no: 31, arabic: "اللَّطِيفُ", latin: "Al-Latif", meaning: "Yang Maha Lembut" },
  { no: 32, arabic: "الْخَبِيرُ", latin: "Al-Khabir", meaning: "Yang Maha Mengenal" },
  { no: 33, arabic: "الْحَلِيمُ", latin: "Al-Halim", meaning: "Yang Maha Penyantun" },
  { no: 34, arabic: "الْعَظِيمُ", latin: "Al-Azim", meaning: "Yang Maha Agung" },
  { no: 35, arabic: "الْغَفُورُ", latin: "Al-Ghafur", meaning: "Yang Maha Pengampun" },
  { no: 36, arabic: "الشَّكُورُ", latin: "Asy-Syakur", meaning: "Yang Maha Pembalas Budi" },
  { no: 37, arabic: "الْعَلِيُّ", latin: "Al-Aliyy", meaning: "Yang Maha Tinggi" },
  { no: 38, arabic: "الْكَبِيرُ", latin: "Al-Kabir", meaning: "Yang Maha Besar" },
  { no: 39, arabic: "الْحَفِيظُ", latin: "Al-Hafiz", meaning: "Yang Maha Memelihara" },
  { no: 40, arabic: "الْمُقِيتُ", latin: "Al-Muqit", meaning: "Yang Maha Pemberi Kecukupan" },
  { no: 41, arabic: "الْحَسِيبُ", latin: "Al-Hasib", meaning: "Yang Maha Membuat Perhitungan" },
  { no: 42, arabic: "الْجَلِيلُ", latin: "Al-Jalil", meaning: "Yang Maha Luhur" },
  { no: 43, arabic: "الْكَرِيمُ", latin: "Al-Karim", meaning: "Yang Maha Mulia" },
  { no: 44, arabic: "الرَّقِيبُ", latin: "Ar-Raqib", meaning: "Yang Maha Mengawasi" },
  { no: 45, arabic: "الْمُجِيبُ", latin: "Al-Mujib", meaning: "Yang Maha Mengabulkan" },
  { no: 46, arabic: "الْوَاسِعُ", latin: "Al-Wasi'", meaning: "Yang Maha Luas" },
  { no: 47, arabic: "الْحَكِيمُ", latin: "Al-Hakim", meaning: "Yang Maha Bijaksana" },
  { no: 48, arabic: "الْوَدُودُ", latin: "Al-Wadud", meaning: "Yang Maha Pencinta" },
  { no: 49, arabic: "الْمَجِيدُ", latin: "Al-Majid", meaning: "Yang Maha Mulia" },
  { no: 50, arabic: "الْبَاعِثُ", latin: "Al-Ba'ith", meaning: "Yang Maha Membangkitkan" },
  { no: 51, arabic: "الشَّهِيدُ", latin: "Asy-Syahid", meaning: "Yang Maha Menyaksikan" },
  { no: 52, arabic: "الْحَقُّ", latin: "Al-Haqq", meaning: "Yang Maha Benar" },
  { no: 53, arabic: "الْوَكِيلُ", latin: "Al-Wakil", meaning: "Yang Maha Memelihara" },
  { no: 54, arabic: "الْقَوِيُّ", latin: "Al-Qawiyy", meaning: "Yang Maha Kuat" },
  { no: 55, arabic: "الْمَتِينُ", latin: "Al-Matin", meaning: "Yang Maha Kokoh" },
  { no: 56, arabic: "الْوَلِيُّ", latin: "Al-Waliyy", meaning: "Yang Maha Melindungi" },
  { no: 57, arabic: "الْحَمِيدُ", latin: "Al-Hamid", meaning: "Yang Maha Terpuji" },
  { no: 58, arabic: "الْمُحْصِي", latin: "Al-Muhshi", meaning: "Yang Maha Menghitung" },
  { no: 59, arabic: "الْمُبْدِئُ", latin: "Al-Mubdi'", meaning: "Yang Maha Memulai" },
  { no: 60, arabic: "الْمُعِيدُ", latin: "Al-Mu'id", meaning: "Yang Maha Mengembalikan" },
  { no: 61, arabic: "الْمُحْيِي", latin: "Al-Muhyi", meaning: "Yang Maha Menghidupkan" },
  { no: 62, arabic: "الْمُمِيتُ", latin: "Al-Mumit", meaning: "Yang Maha Mematikan" },
  { no: 63, arabic: "الْحَيُّ", latin: "Al-Hayy", meaning: "Yang Maha Hidup" },
  { no: 64, arabic: "الْقَيُّومُ", latin: "Al-Qayyum", meaning: "Yang Maha Mandiri" },
  { no: 65, arabic: "الْوَاجِدُ", latin: "Al-Wajid", meaning: "Yang Maha Menemukan" },
  { no: 66, arabic: "الْمَاجِدُ", latin: "Al-Majid", meaning: "Yang Maha Mulia" },
  { no: 67, arabic: "الْوَاحِدُ", latin: "Al-Wahid", meaning: "Yang Maha Tunggal" },
  { no: 68, arabic: "الصَّمَدُ", latin: "As-Shamad", meaning: "Yang Maha Dibutuhkan" },
  { no: 69, arabic: "الْقَادِرُ", latin: "Al-Qadir", meaning: "Yang Maha Kuasa" },
  { no: 70, arabic: "الْمُقْتَدِرُ", latin: "Al-Muqtadir", meaning: "Yang Maha Berkuasa" },
  { no: 71, arabic: "الْمُقَدِّمُ", latin: "Al-Muqaddim", meaning: "Yang Maha Mendahulukan" },
  { no: 72, arabic: "الْمُؤَخِّرُ", latin: "Al-Mu'akhkhir", meaning: "Yang Maha Mengakhirkan" },
  { no: 73, arabic: "الْأَوَّلُ", latin: "Al-Awwal", meaning: "Yang Maha Awal" },
  { no: 74, arabic: "الْآخِرُ", latin: "Al-Akhir", meaning: "Yang Maha Akhir" },
  { no: 75, arabic: "الظَّاهِرُ", latin: "Az-Zahir", meaning: "Yang Maha Nyata" },
  { no: 76, arabic: "الْبَاطِنُ", latin: "Al-Batin", meaning: "Yang Maha Ghaib" },
  { no: 77, arabic: "الْوَالِي", latin: "Al-Wali", meaning: "Yang Maha Memerintah" },
  { no: 78, arabic: "الْمُتَعَالِي", latin: "Al-Muta'ali", meaning: "Yang Maha Tinggi" },
  { no: 79, arabic: "الْبَرُّ", latin: "Al-Barr", meaning: "Yang Maha Penderma" },
  { no: 80, arabic: "التَّوَّابُ", latin: "At-Tawwab", meaning: "Yang Maha Penerima Tobat" },
  { no: 81, arabic: "الْمُنْتَقِمُ", latin: "Al-Muntaqim", meaning: "Yang Maha Pemberi Balasan" },
  { no: 82, arabic: "الْعَفُوُّ", latin: "Al-Afuww", meaning: "Yang Maha Pemaaf" },
  { no: 83, arabic: "الرَّؤُوفُ", latin: "Ar-Ra'uf", meaning: "Yang Maha Pengasuh" },
  { no: 84, arabic: "مَالِكُ الْمُلْكِ", latin: "Malikul Mulk", meaning: "Yang Maha Menguasai Kerajaan" },
  { no: 85, arabic: "ذُو الْجَلَالِ وَالْإِكْرَامِ", latin: "Dzul Jalali wal Ikram", meaning: "Yang Maha Memiliki Keagungan dan Kemuliaan" },
  { no: 86, arabic: "الْمُقْسِطُ", latin: "Al-Muqsit", meaning: "Yang Maha Adil" },
  { no: 87, arabic: "الْجَامِعُ", latin: "Al-Jami'", meaning: "Yang Maha Mengumpulkan" },
  { no: 88, arabic: "الْغَنِيُّ", latin: "Al-Ghaniyy", meaning: "Yang Maha Kaya" },
  { no: 89, arabic: "الْمُغْنِي", latin: "Al-Mughni", meaning: "Yang Maha Memberi Kekayaan" },
  { no: 90, arabic: "الْمَانِعُ", latin: "Al-Mani'", meaning: "Yang Maha Mencegah" },
  { no: 91, arabic: "الضَّارُّ", latin: "Ad-Darr", meaning: "Yang Maha Pemberi Derita" },
  { no: 92, arabic: "النَّافِعُ", latin: "An-Nafi'", meaning: "Yang Maha Pemberi Manfaat" },
  { no: 93, arabic: "النُّورُ", latin: "An-Nur", meaning: "Yang Maha Bercahaya" },
  { no: 94, arabic: "الْهَادِي", latin: "Al-Hadi", meaning: "Yang Maha Memberi Petunjuk" },
  { no: 95, arabic: "الْبَدِيعُ", latin: "Al-Badi'", meaning: "Yang Maha Pencipta yang Tiada Banding" },
  { no: 96, arabic: "الْبَاقِي", latin: "Al-Baqi", meaning: "Yang Maha Kekal" },
  { no: 97, arabic: "الْوَارِثُ", latin: "Al-Warits", meaning: "Yang Maha Pewaris" },
  { no: 98, arabic: "الرَّشِيدُ", latin: "Ar-Rasyid", meaning: "Yang Maha Pandai" },
  { no: 99, arabic: "الصَّبُورُ", latin: "As-Shabur", meaning: "Yang Maha Penyabar" },
];

export type Hijaiyah = { arabic: string; name: string };

export const HIJAIYAH: Hijaiyah[] = [
  { arabic: "ا", name: "Alif" },
  { arabic: "ب", name: "Ba" },
  { arabic: "ت", name: "Ta" },
  { arabic: "ث", name: "Tsa" },
  { arabic: "ج", name: "Jim" },
  { arabic: "ح", name: "Ha" },
  { arabic: "خ", name: "Kha" },
  { arabic: "د", name: "Dal" },
  { arabic: "ذ", name: "Dzal" },
  { arabic: "ر", name: "Ra" },
  { arabic: "ز", name: "Zai" },
  { arabic: "س", name: "Sin" },
  { arabic: "ش", name: "Syin" },
  { arabic: "ص", name: "Shad" },
  { arabic: "ض", name: "Dhad" },
  { arabic: "ط", name: "Tha" },
  { arabic: "ظ", name: "Zha" },
  { arabic: "ع", name: "Ain" },
  { arabic: "غ", name: "Ghain" },
  { arabic: "ف", name: "Fa" },
  { arabic: "ق", name: "Qaf" },
  { arabic: "ك", name: "Kaf" },
  { arabic: "ل", name: "Lam" },
  { arabic: "م", name: "Mim" },
  { arabic: "ن", name: "Nun" },
  { arabic: "و", name: "Waw" },
  { arabic: "ه", name: "Ha" },
  { arabic: "ي", name: "Ya" },
];

export type SurahShort = {
  no: number;
  name: string;
  arabicName: string;
  ayahs: number;
  arabic: string[];
  translation: string[];
  video?: string;
};

export const JUZ30_SURAHS: SurahShort[] = [
  {
    no: 103,
    name: "Al-'Ashr",
    arabicName: "الْعَصْرِ",
    ayahs: 3,
    arabic: [
      "وَالْعَصْرِ",
      "إِنَّ الْإِنسَانَ لَفِي خُسْرٍ",
      "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
    ],
    translation: [
      "Demi masa.",
      "Sungguh, manusia berada dalam kerugian,",
      "kecuali orang-orang yang beriman dan mengerjakan kebajikan serta saling menasihati untuk kebenaran dan saling menasihati untuk kesabaran.",
    ],
  },
  {
    no: 108,
    name: "Al-Kautsar",
    arabicName: "الْكَوْثَرِ",
    ayahs: 3,
    arabic: [
      "إِنَّآ أَعْطَيْنَاكَ الْكَوْثَرَ",
      "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
      "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
    ],
    translation: [
      "Sungguh, Kami telah memberimu (Muhammad) nikmat yang banyak.",
      "Maka laksanakanlah salat karena Tuhanmu, dan berkurbanlah (sebagai ibadah dan mendekatkan diri kepada Allah).",
      "Sungguh, orang-orang yang membencimu dialah yang terputus (dari rahmat Allah).",
    ],
  },
  {
    no: 109,
    name: "Al-Kafirun",
    arabicName: "الْكَافِرُونَ",
    ayahs: 6,
    arabic: [
      "قُلْ يَآ أَيُّهَا الْكَافِرُونَ",
      "لَآ أَعْبُدُ مَا تَعْبُدُونَ",
      "وَلَآ أَنتُمْ عَابِدُونَ مَآ أَعْبُدُ",
      "وَلَآ أَنَا۠ عَابِدٌ مَّا عَبَدتُّمْ",
      "وَلَآ أَنتُمْ عَابِدُونَ مَآ أَعْبُدُ",
      "لَكُمْ دِينُكُمْ وَلِيَ دِينِ",
    ],
    translation: [
      "Katakanlah (Muhammad), \"Wahai orang-orang kafir!",
      "aku tidak akan menyembah apa yang kamu sembah,",
      "dan kamu bukan penyembah apa yang aku sembah,",
      "dan aku tidak pernah menjadi penyembah apa yang kamu sembah,",
      "dan kamu tidak pernah (pula) menjadi penyembah apa yang aku sembah.",
      "Untukmu agamamu, dan untukku agamaku.\"",
    ],
  },
  {
    no: 110,
    name: "An-Nasr",
    arabicName: "النَّصْرِ",
    ayahs: 3,
    arabic: [
      "إِذَا جَآءَ نَصْرُ اللَّهِ وَالْفَتْحُ",
      "وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا",
      "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا",
    ],
    translation: [
      "Apabila telah datang pertolongan Allah dan kemenangan,",
      "dan engkau melihat manusia berbondong-bondong masuk agama Allah.",
      "maka bertasbihlah dengan memuji Tuhanmu dan mohonlah ampunan kepada-Nya. Sungguh, Dia Maha Penerima tobat.",
    ],
    video: "https://youtube.com/shorts/3-FS1OiMGu4",
  },
  {
    no: 112,
    name: "Al-Ikhlas",
    arabicName: "الْإِخْلَاصِ",
    ayahs: 4,
    arabic: [
      "قُلْ هُوَ اللَّهُ أَحَدٌ",
      "اللَّهُ الصَّمَدُ",
      "لَمْ يَلِدْ وَلَمْ يُولَدْ",
      "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
    ],
    translation: [
      "Katakanlah (Muhammad), \"Dialah Allah, Yang Maha Esa.",
      "Allah tempat meminta segala sesuatu.",
      "(Allah) tidak beranak dan tidak pula diperanakkan.",
      "Dan tidak ada sesuatu yang setara dengan Dia.\"",
    ],
    video: "https://www.youtube.com/shorts/4Luw2oF6M-4",
  },
  {
    no: 113,
    name: "Al-Falaq",
    arabicName: "الْفَلَقِ",
    ayahs: 5,
    arabic: [
      "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
      "مِن شَرِّ مَا خَلَقَ",
      "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ",
      "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
      "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    ],
    translation: [
      "Katakanlah, \"Aku berlindung kepada Tuhan yang menguasai subuh (fajar),",
      "dari kejahatan (makhluk yang) Dia ciptakan,",
      "dan dari kejahatan malam apabila telah gelap gulita,",
      "dan dari kejahatan (perempuan-perempuan) penyihir yang meniup pada buhul-buhul (talinya),",
      "dan dari kejahatan orang yang dengki apabila dia dengki.\"",
    ],
    video: "https://youtube.com/shorts/mqCP5tvL2xo",
  },
  {
    no: 114,
    name: "An-Nas",
    arabicName: "النَّاسِ",
    ayahs: 6,
    arabic: [
      "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
      "مَلِكِ النَّاسِ",
      "إِلَٰهِ النَّاسِ",
      "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
      "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
      "مِنَ الْجِنَّةِ وَالنَّاسِ",
    ],
    translation: [
      "Katakanlah, \"Aku berlindung kepada Tuhannya manusia,",
      "Raja manusia,",
      "sembahan manusia,",
      "dari kejahatan (bisikan) setan yang bersembunyi,",
      "yang membisikkan (kejahatan) ke dalam dada manusia,",
      "dari (golongan) jin dan manusia.\"",
    ],
    video: "https://youtube.com/shorts/JeNtPihTyXk",
  },
];

export type Qari = { id: string; name: string; edition: string };

export const QARIS: Qari[] = [
  { id: "alafasy", name: "Mishary Rashid Alafasy", edition: "ar.alafasy" },
  { id: "abdulbasit", name: "Abdul Basit", edition: "ar.abdulbasitmurattal" },
  { id: "ghamdi", name: "Saad Al-Ghamdi", edition: "ar.saoodshuraym" },
  { id: "muaiqly", name: "Maher Al-Muaiqly", edition: "ar.mahermuaiqly" },
  { id: "minshawi", name: "Mohamed Siddiq El-Minshawi", edition: "ar.minshawi" },
];

/** Audio satu surah penuh dari Islamic Network CDN. */
export function surahAudioUrl(edition: string, surahNo: number): string {
  return `https://cdn.islamic.network/quran/audio-surah/128/${edition}/${surahNo}.mp3`;
}

export type Flashcard = { arabic: string; latin: string; en: string; id: string };

export const FLASHCARDS: Flashcard[] = [
  { arabic: "كِتَابٌ", latin: "Kitaabun", en: "Book", id: "Buku" },
  { arabic: "مَاءٌ", latin: "Maa-un", en: "Water", id: "Air" },
  { arabic: "شَمْسٌ", latin: "Syamsun", en: "Sun", id: "Matahari" },
  { arabic: "قَمَرٌ", latin: "Qamarun", en: "Moon", id: "Bulan" },
  { arabic: "بَيْتٌ", latin: "Baitun", en: "House", id: "Rumah" },
  { arabic: "مَسْجِدٌ", latin: "Masjidun", en: "Mosque", id: "Masjid" },
  { arabic: "قَلَمٌ", latin: "Qalamun", en: "Pen", id: "Pena" },
  { arabic: "سَيَّارَةٌ", latin: "Sayyaaratun", en: "Car", id: "Mobil" },
  { arabic: "شَجَرَةٌ", latin: "Syajaratun", en: "Tree", id: "Pohon" },
  { arabic: "طَائِرٌ", latin: "Thaa-irun", en: "Bird", id: "Burung" },
];

export const AMAL_HARIAN = [
  "Shalat Subuh berjamaah",
  "Shalat Dzuhur",
  "Shalat Ashar",
  "Shalat Maghrib",
  "Shalat Isya",
  "Baca Al-Qur'an",
  "Dzikir pagi / petang",
  "Sedekah hari ini",
  "Berbakti kepada orang tua",
  "Tidur lebih awal",
];

export const WUDHU_STEPS = [
  "Niat dalam hati, lalu membaca Bismillah.",
  "Membasuh kedua telapak tangan 3 kali.",
  "Berkumur-kumur 3 kali.",
  "Membersihkan hidung (istinsyaq) 3 kali.",
  "Membasuh wajah 3 kali, dari dahi sampai dagu.",
  "Membasuh kedua tangan sampai siku 3 kali, kanan dulu.",
  "Mengusap sebagian kepala 1 kali (cukup sebagian kepala, mis. ubun-ubun; mengusap seluruh kepala lebih utama).",
  "Membasuh kedua telinga 1 kali.",
  "Membasuh kedua kaki sampai mata kaki 3 kali, kanan dulu.",
  "Semua langkah dilakukan berurutan (tertib) — dalam mazhab Syafi'i, tertib termasuk rukun wudhu.",
];

export const SHALAT_STEPS = [
  "Berdiri menghadap kiblat, niat shalat dalam hati.",
  "Takbiratul ihram: mengangkat kedua tangan sambil mengucap Allahu Akbar.",
  "Membaca doa iftitah, lalu Al-Fatihah, lalu surah pendek.",
  "Ruku: membungkuk dengan punggung lurus, baca Subhana rabbiyal 'azhim 3 kali.",
  "I'tidal: berdiri tegak, baca Sami'allahu liman hamidah.",
  "Sujud: dahi, hidung, kedua tangan, lutut, dan ujung kaki menyentuh lantai. Baca Subhana rabbiyal a'la 3 kali.",
  "Duduk di antara dua sujud, lalu sujud kedua.",
  "Setelah sujud kedua rakaat kedua, duduk tasyahud awal (tahiyat awal), lalu berdiri untuk rakaat berikutnya.",
  "Pada shalat Subuh, setelah i'tidal rakaat kedua, membaca doa Qunut (sunnah muakkad menurut mazhab Syafi'i; lihat Doa Qunut di Doa Harian).",
  "Pada rakaat terakhir, duduk tasyahud akhir (tawarruk) lalu salam ke kanan dan ke kiri.",
];

// ---------- Mutiara Hari Ini ----------
// Kutipan-kutipan hadits yang dikenal luas. Diputar berdasarkan hari.
export const MUTIARA: { text: string; source: string }[] = [
  {
    text: "Kebaikan Islam seseorang tercermin dari kemampuannya meninggalkan hal-hal yang tidak berguna baginya.",
    source: "HR. Tirmidzi",
  },
  {
    text: "Sebaik-baik kalian adalah yang mempelajari Al-Qur'an dan mengajarkannya.",
    source: "HR. Bukhari",
  },
  {
    text: "Barang siapa menempuh jalan untuk mencari ilmu, Allah akan mudahkan baginya jalan menuju surga.",
    source: "HR. Muslim",
  },
  {
    text: "Kebersihan adalah sebagian dari iman.",
    source: "HR. Muslim",
  },
  {
    text: "Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia lain.",
    source: "HR. Ahmad",
  },
  {
    text: "Sesungguhnya Allah itu indah dan menyukai keindahan.",
    source: "HR. Muslim",
  },
  {
    text: "Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam.",
    source: "HR. Bukhari dan Muslim",
  },
];

export function mutiaraHariIni(now = new Date()): { text: string; source: string } {
  const start = new Date(now.getFullYear(), 0, 0);
  const day = Math.floor((now.getTime() - start.getTime()) / 86400000);
  return MUTIARA[day % MUTIARA.length];
}

// ---------- Fitur Utama (foto) ----------
// Foto dari Wikimedia Commons (sudah diverifikasi dapat diakses).
// Fallback: gradasi zamrud + pola geometris SVG (di komponen PhotoCard).
export type FiturUtama = { href: string; label: string; photo: string; credit: string };

export const FITUR_UTAMA: FiturUtama[] = [
  {
    href: "/quran/baca",
    label: "Al-Qur'an",
    photo:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/The_Holy_Qur%27an_placed_on_a_Rehal_at_the_Abuja_National_Mosque.jpg/960px-The_Holy_Qur%27an_placed_on_a_Rehal_at_the_Abuja_National_Mosque.jpg",
    credit: "Al-Qur'an di atas rehal — Wikimedia Commons",
  },
  {
    href: "/ibadah/yasin-tahlil",
    label: "Yasin & Tahlil",
    photo:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/A_Man_Reading_Holy_Quran_inside_the_Mosque.jpg/960px-A_Man_Reading_Holy_Quran_inside_the_Mosque.jpg",
    credit: "Membaca Al-Qur'an di masjid — Wikimedia Commons",
  },
  {
    href: "/ibadah/doa",
    label: "Doa Harian",
    photo:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/A_Muslim_worshipper_raises_his_hands_in_sincere_supplication_%28du%E2%80%98a.jpg/960px-A_Muslim_worshipper_raises_his_hands_in_sincere_supplication_%28du%E2%80%98a.jpg",
    credit: "Tangan menengadah berdoa — Wikimedia Commons",
  },
  {
    href: "/ibadah/dzikir",
    label: "Dzikir",
    photo:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/A_Qur%E2%80%99anic_teacher_sits_on_a_carpet_holding_a_tasbih_%28prayer_beads%29_while_teaching_the_Holy_Qur%E2%80%99an.jpg/960px-A_Qur%E2%80%99anic_teacher_sits_on_a_carpet_holding_a_tasbih_%28prayer_beads%29_while_teaching_the_Holy_Qur%E2%80%99an.jpg",
    credit: "Guru memegang tasbih — Wikimedia Commons",
  },
  {
    href: "/ibadah/tasbih",
    label: "Tasbih Digital",
    photo:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Tasbih_or_prayer_beads.jpg/960px-Tasbih_or_prayer_beads.jpg",
    credit: "Tasbih — Wikimedia Commons",
  },
  {
    href: "/ibadah/jadwal",
    label: "Jadwal Shalat",
    photo:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Hassan_II_Mosque_and_Its_Minaret_at_Sunset_%E2%80%93_Casablanca%2C_Morocco.jpg/960px-Hassan_II_Mosque_and_Its_Minaret_at_Sunset_%E2%80%93_Casablanca%2C_Morocco.jpg",
    credit: "Masjid Hassan II saat senja — Wikimedia Commons",
  },
];

// ---------- Pembagian Juz & halaman mushaf ----------
// Batas awal setiap juz (surah:ayat) — pembagian standar mushaf Madinah.
export const JUZ_STARTS: { juz: number; surah: number; ayah: number }[] = [
  { juz: 1, surah: 1, ayah: 1 },
  { juz: 2, surah: 2, ayah: 142 },
  { juz: 3, surah: 2, ayah: 253 },
  { juz: 4, surah: 3, ayah: 93 },
  { juz: 5, surah: 4, ayah: 24 },
  { juz: 6, surah: 4, ayah: 148 },
  { juz: 7, surah: 5, ayah: 82 },
  { juz: 8, surah: 6, ayah: 111 },
  { juz: 9, surah: 7, ayah: 88 },
  { juz: 10, surah: 8, ayah: 41 },
  { juz: 11, surah: 9, ayah: 93 },
  { juz: 12, surah: 11, ayah: 6 },
  { juz: 13, surah: 12, ayah: 53 },
  { juz: 14, surah: 15, ayah: 1 },
  { juz: 15, surah: 17, ayah: 1 },
  { juz: 16, surah: 18, ayah: 75 },
  { juz: 17, surah: 21, ayah: 1 },
  { juz: 18, surah: 23, ayah: 1 },
  { juz: 19, surah: 25, ayah: 21 },
  { juz: 20, surah: 27, ayah: 56 },
  { juz: 21, surah: 29, ayah: 46 },
  { juz: 22, surah: 33, ayah: 31 },
  { juz: 23, surah: 36, ayah: 28 },
  { juz: 24, surah: 39, ayah: 32 },
  { juz: 25, surah: 41, ayah: 47 },
  { juz: 26, surah: 46, ayah: 1 },
  { juz: 27, surah: 51, ayah: 31 },
  { juz: 28, surah: 58, ayah: 1 },
  { juz: 29, surah: 67, ayah: 1 },
  { juz: 30, surah: 78, ayah: 1 },
];

// Halaman awal setiap juz pada mushaf Madinah (604 halaman).
export const JUZ_PAGE_STARTS: number[] = [
  1, 22, 42, 62, 82, 102, 121, 142, 162, 182, 201, 222, 242, 262, 282, 302, 322,
  342, 362, 382, 402, 422, 442, 462, 482, 502, 522, 542, 562, 582,
];

/** Juz tempat awal sebuah surah berada. */
export function juzOfSurah(surahNo: number): number {
  let juz = 1;
  for (const s of JUZ_STARTS) {
    if (s.surah <= surahNo) juz = s.juz;
    else break;
  }
  return juz;
}

/** Rentang nomor surah yang tercakup dalam satu juz (awal–akhir). */
export function surahsInJuz(juz: number): [number, number] {
  const start = JUZ_STARTS[juz - 1];
  if (juz >= 30) return [start.surah, 114];
  const next = JUZ_STARTS[juz];
  const end = next.ayah === 1 ? next.surah - 1 : next.surah;
  return [start.surah, Math.max(start.surah, end)];
}

/** Juz tempat sebuah halaman mushaf berada (1–604). */
export function juzForPage(page: number): number {
  const p = Math.min(604, Math.max(1, page));
  let juz = 1;
  for (let i = 0; i < JUZ_PAGE_STARTS.length; i++) {
    if (JUZ_PAGE_STARTS[i] <= p) juz = i + 1;
    else break;
  }
  return juz;
}

/** Rentang halaman mushaf untuk satu juz. */
export function pageRangeOfJuz(juz: number): [number, number] {
  const start = JUZ_PAGE_STARTS[juz - 1];
  const end = juz >= 30 ? 604 : JUZ_PAGE_STARTS[juz] - 1;
  return [start, end];
}

// ---------- Perpustakaan / Ruang Baca (menu baru, Adam 2026-11-20) ----------
// Buku TIDAK disimpan di repo — hanya metadata + tautan ke file gratis di
// situs sumbernya (Archive.org, SantriOnline). Semua URL download di bawah
// ini terverifikasi hidup (HTTP 200 + application/pdf) pada 2026-11-20.
// SantriOnline memblokir framing (X-Frame-Options: SAMEORIGIN) jadi halamannya
// dibuka di tab baru; Archive.org bisa di-embed (archive.org/embed/<id>).

export type BukuKategori = "Kitab" | "Novel & Cerita" | "Pendidikan";

export type Buku = {
  slug: string;
  title: string;
  author: string;
  category: BukuKategori;
  language: string; // "Indonesia" | "Arab"
  desc: string;
  source: string; // nama situs sumber (atribusi)
  embedId?: string; // identifier Archive.org — dibaca di dalam aplikasi
  readUrl?: string; // halaman baca di situs sumber (alternatif / bila tak bisa di-embed)
  downloadUrl: string; // file PDF langsung di situs sumber
};

export const BUKU_KATEGORI: { slug: string; label: string }[] = [
  { slug: "semua", label: "Semua" },
  { slug: "Kitab", label: "Kitab" },
  { slug: "Novel & Cerita", label: "Novel & Cerita" },
  { slug: "Pendidikan", label: "Pendidikan" },
];

export const PERPUSTAKAAN: Buku[] = [
  {
    slug: "safinatun-najah",
    title: "Safinatun Najah",
    author: "Salim bin Sumair Al-Hadhrami",
    category: "Kitab",
    language: "Arab",
    desc: "Matan fiqih mazhab Syafi'i untuk pemula — thaharah, shalat, dan dasar-dasar ibadah.",
    source: "Archive.org",
    embedId: "SafinatunNajah_201901",
    readUrl: "https://app.santrionline.com/kitab/safinatun-najah/baca",
    downloadUrl: "https://archive.org/download/SafinatunNajah_201901/Safinatun%20Najah.pdf",
  },
  {
    slug: "aqidatul-awam",
    title: "Aqidatul Awam (Terjemah)",
    author: "Ahmad Al-Marzuqi",
    category: "Kitab",
    language: "Indonesia",
    desc: "Nadzam aqidah Ahlussunnah wal Jama'ah yang biasa dihafal santri pesantren, lengkap dengan terjemahannya.",
    source: "Archive.org",
    embedId: "terjemah-aqidatul-awam",
    readUrl: "https://app.santrionline.com/kitab/aqidatul-awam/baca",
    downloadUrl: "https://archive.org/download/terjemah-aqidatul-awam/Terjemah_Aqidatul_Awam.pdf",
  },
  {
    slug: "talim-mutaallim",
    title: "Ta'lim Muta'allim (Terjemah)",
    author: "Az-Zarnuji",
    category: "Kitab",
    language: "Indonesia",
    desc: "Kitab klasik tentang adab menuntut ilmu — niat, guru, dan cara belajar yang benar.",
    source: "Archive.org",
    embedId: "terjemahan-talim-mutaallim",
    downloadUrl:
      "https://archive.org/download/terjemahan-talim-mutaallim/Terjemahan%20Ta%27lim%20Muta%27allim.pdf",
  },
  {
    slug: "arbain-nawawi",
    title: "Arbain Nawawi (Terjemah)",
    author: "Imam An-Nawawi",
    category: "Kitab",
    language: "Indonesia",
    desc: "Kumpulan 42 hadis pokok agama pilihan Imam An-Nawawi, lengkap dengan terjemahannya.",
    source: "Archive.org",
    embedId: "terjemah-hadits-arbain-nawawi",
    readUrl: "https://app.santrionline.com/kitab/arbain-nawawi/baca",
    downloadUrl:
      "https://archive.org/download/terjemah-hadits-arbain-nawawi/Terjemah_Hadits_Arbain_Nawawi.pdf",
  },
  {
    slug: "riyadhus-shalihin",
    title: "Riyadhus Shalihin — Buku 1",
    author: "Imam An-Nawawi",
    category: "Kitab",
    language: "Indonesia",
    desc: "Kumpulan hadis tentang akhlak dan amal saleh dari Imam An-Nawawi — buku pertama.",
    source: "Archive.org",
    embedId: "riyadhus-shalihin-buku-2-imam-nawawi",
    downloadUrl:
      "https://archive.org/download/riyadhus-shalihin-buku-2-imam-nawawi/Riyadhus%20Shalihin%20Buku%201%20-%20Imam-Nawawi.pdf",
  },
  {
    slug: "bulughul-maram",
    title: "Bulughul Maram (Terjemah Indonesia)",
    author: "Ibnu Hajar Al-Asqalani",
    category: "Kitab",
    language: "Indonesia",
    desc: "Kumpulan hadis hukum (fiqih) karya Ibnu Hajar Al-Asqalani, lengkap dengan terjemah Indonesia.",
    source: "Archive.org",
    embedId: "BulughulMaramTerjIndonesia",
    downloadUrl:
      "https://archive.org/download/BulughulMaramTerjIndonesia/Bulughul%20Maram%20-Terj%20Indonesia.pdf",
  },
  {
    slug: "tafsir-jalalain",
    title: "Tafsir Jalalain (Terjemah 30 Juz)",
    author: "Jalaluddin Al-Mahalli & Jalaluddin As-Suyuthi",
    category: "Kitab",
    language: "Indonesia",
    desc: "Tafsir Al-Qur'an 30 juz karya Jalaluddin Al-Mahalli dan Jalaluddin As-Suyuthi, terjemah Indonesia.",
    source: "Archive.org",
    embedId: "terjemah-tafsir-jalalain-30-juz",
    downloadUrl:
      "https://archive.org/download/terjemah-tafsir-jalalain-30-juz/Terjemah%20Tafsir%20Jalalain%2030%20Juz.pdf",
  },
  {
    slug: "fathul-qorib",
    title: "Fathul Qorib (Terjemah)",
    author: "Ibnu Qasim Al-Ghazi",
    category: "Kitab",
    language: "Indonesia",
    desc: "Syarah Matan Taqrib — fiqih mazhab Syafi'i lengkap, terjemah Indonesia.",
    source: "Archive.org",
    embedId: "fathul-qorib-terjemah",
    downloadUrl: "https://archive.org/download/fathul-qorib-terjemah/Fathul%20Qorib%20Terjemah.pdf",
  },
  {
    slug: "sirah-nabawiyah",
    title: "Sirah Nabawiyah",
    author: "Shafiyyurrahman Al-Mubarakfuri",
    category: "Novel & Cerita",
    language: "Indonesia",
    desc: "Sirah Nabi Muhammad ﷺ karya Syaikh Shafiyyurrahman Al-Mubarakfuri (Ar-Raheeq Al-Makhtum), terjemah Indonesia.",
    source: "Archive.org",
    embedId: "sirah-nabawiyah_202403",
    downloadUrl: "https://archive.org/download/sirah-nabawiyah_202403/Sirah%20Nabawiyah.pdf",
  },
  {
    slug: "kisah-para-nabi",
    title: "Kisah Para Nabi — 31 Nabi dari Adam hingga Isa",
    author: "Tidak tercantum",
    category: "Novel & Cerita",
    language: "Indonesia",
    desc: "Kisah 31 nabi dari Adam hingga Isa dalam bahasa Indonesia.",
    source: "Archive.org",
    embedId: "kisah-para-nabi-kisah-31-nabi-dari-adam-hingga-isa",
    downloadUrl:
      "https://archive.org/download/kisah-para-nabi-kisah-31-nabi-dari-adam-hingga-isa/Kisah%20Para%20Nabi%20-%20Kisah%2031%20Nabi%20dari%20Adam%20hingga%20Isa.pdf",
  },
  {
    slug: "sejarah-hidup-nabi",
    title: "Sejarah Hidup Nabi Muhammad SAW",
    author: "Tidak tercantum",
    category: "Novel & Cerita",
    language: "Indonesia",
    desc: "Riwayat hidup Rasulullah ﷺ dari kelahiran hingga wafat.",
    source: "Archive.org",
    embedId: "KISAH_SIRAH_DLL",
    downloadUrl:
      "https://archive.org/download/KISAH_SIRAH_DLL/001-Sejarah-hidup-nabi-muhammad-saw.pdf",
  },
  {
    slug: "cerita-anak-kemendikbud",
    title: "Kumpulan Buku Cerita Anak Kemendikbud",
    author: "Kementerian Pendidikan dan Kebudayaan",
    category: "Novel & Cerita",
    language: "Indonesia",
    desc: "Kumpulan buku cerita anak dari Kementerian Pendidikan dan Kebudayaan.",
    source: "Archive.org",
    embedId: "kumpulan-buku-cerita-anak-kemendikbud",
    downloadUrl:
      "https://archive.org/download/kumpulan-buku-cerita-anak-kemendikbud/Kumpulan%20Buku%20Cerita%20Anak%20Kemendikbud.pdf",
  },
  {
    slug: "tuntunan-shalat-nu",
    title: "Tuntunan Shalat untuk Warga NU & Dalil-Dalilnya",
    author: "M. Sholeh Qosim & A. Afif Amrullah",
    category: "Pendidikan",
    language: "Indonesia",
    desc: "Panduan shalat ala warga NU beserta dalil-dalilnya, dari LTM-PBNU (2014).",
    source: "Archive.org",
    embedId: "kh-m.-sholeh-qosim-tuntunan-shalat-untuk-warga-nu-dalil-dalilnya-unlocked",
    downloadUrl:
      "https://archive.org/download/kh-m.-sholeh-qosim-tuntunan-shalat-untuk-warga-nu-dalil-dalilnya-unlocked/KH%20M.%20Sholeh%20Qosim%20-%20Tuntunan%20Shalat%20untuk%20Warga%20NU%20%26%20Dalil-Dalilnya%20UNLOCKED.pdf",
  },
  {
    slug: "pengantar-nahwu",
    title: "Pengantar Ilmu Nahwu — Belajar Bahasa Arab sampai Bisa",
    author: "Muhammad Haris Zubaidillah",
    category: "Pendidikan",
    language: "Indonesia",
    desc: "Belajar bahasa Arab dari dasar sampai bisa — pengantar ilmu nahwu (2017).",
    source: "Archive.org",
    embedId: "muhammad-haris-zubaidilllah-pengantar-ilmu-nahwu-belajar-bahasa-arab-sampai-bisa-2017",
    downloadUrl:
      "https://archive.org/download/muhammad-haris-zubaidilllah-pengantar-ilmu-nahwu-belajar-bahasa-arab-sampai-bisa-2017/Muhammad%20Haris%20Zubaidilllah%20-%20Pengantar%20Ilmu%20Nahwu_Belajar%20Bahasa%20Arab%20sampai%20Bisa%20-%202017.pdf",
  },
  {
    slug: "belajar-arab-dasar",
    title: "Ringkasan Belajar Bahasa Arab Dasar dari Nol",
    author: "Abu Yusuf Akhmad Ja'far",
    category: "Pendidikan",
    language: "Indonesia",
    desc: "Ringkasan belajar bahasa Arab dasar dari nol (materi Ustadz Firanda).",
    source: "Archive.org",
    embedId: "ringkasan-belajar-bahasa-arab-dasar-dari-nol",
    downloadUrl:
      "https://archive.org/download/ringkasan-belajar-bahasa-arab-dasar-dari-nol/Ringkasan%20Belajar%20Bahasa%20Arab%20Dasar%20Dari%20Nol%20Bersama%20Ustadz%20Firanda%20oleh%20Ustadz%20Abu%20Yusuf%20Akhmad%20Ja%27far.pdf",
  },
];

/** Buku yang tampil di slider beranda (campuran kitab, cerita, dan pendidikan). */
export const BUKU_PILIHAN: string[] = [
  "safinatun-najah",
  "arbain-nawawi",
  "sirah-nabawiyah",
  "kisah-para-nabi",
  "riyadhus-shalihin",
  "tuntunan-shalat-nu",
];

/** Menu tambahan di luar /ibadah/* dan /quran/* (dirender di Menu Lainnya). */
export type MenuLink = MenuEntry & { href: string };

export const MENU_TAMBAHAN: MenuLink[] = [
  { slug: "perpustakaan", label: "Perpustakaan", icon: "book-open", href: "/perpustakaan" },
  { slug: "pengingat", label: "Pengingat Amalan", icon: "clock", href: "/pengingat" },
];
