// Fitur perbesar di semua permukaan baca (Adam 2026-11-20 13:55 WIB):
// satu ukuran teks bersama (A- A A+ A++ = 24/28/32/40px) tersimpan di
// localStorage + layar penuh (Fullscreen API + fallback CSS mode baca penuh).
import { useCallback, useEffect, useRef, useState } from "react";

export type ReaderFontSize = "md" | "lg" | "xl" | "xxl";

/** Normalisasi maddah global (Adam 2026-11-20): U+0672 (ٲ — di font
 *  UthmanicHafs digambar sebagai BULATAN berisi) → U+0670 (ٰ — alif
 *  khanjariyah / harakat tegak berdiri, garis tegak lurus kecil). Dipakai di
 *  SEMUA teks Arab yang dirender — reader Qur'an, Yasin, doa, wirid, tahlil —
 *  bukan hanya tajwid. Font lain (Amiri, Scheherazade, Noto) menggambar
 *  keduanya sebagai garis tegak, tapi normalisasi ini tetap diterapkan supaya
 *  teksnya konsisten apa pun font yang dipakai.
 *  CATATAN (2026-11-21): fungsi ini DULU juga membuang U+06DF (۟ — sifir
 *  mustadir). Pembuangan itu DIHAPUS — sifir mustadir + mustathil kini
 *  DIKEMBALIKAN oleh mapper (lib/tajweed-map.ts) dari teks Uthmani, dan
 *  dirender benar oleh font me_quran (lingkaran kecil di atas huruf diam,
 *  bukan bulatan besar seperti di UthmanicHafs dulu). Teks Simple tidak
 *  mengandung U+06DF, jadi penghapusan ini tidak mengubah teks Simple;
 *  satu-satunya teks yang kini memuat sifir adalah teks hasil mapper +
 *  teks tertanam Juz 30 (109:4) — keduanya memang harus menampilkannya.
 *  ALIF KECIL KATA ALLAH (Adam 2026-12-01): mushaf cetak menulis
 *  "alhamdulillaahi" (QS. Saba' 34:1, Al-Fatihah 1:2) dengan alif kecil
 *  (dagger alif U+0670) di atas lam kedua — dibaca 2 ketukan — tapi teks
 *  digital (Quran.com text_imlaei DAN text_uthmani) TIDAK mengandung
 *  U+0670 pada kata Allah sama sekali, jadi tanda ini TIDAK BISA
 *  dikembalikan dari Uthmani seperti mad silah — harus aturan kata
 *  eksplisit di sini (dan pass yang sama di mapper, lib/tajweed-map.ts).
 *  Cakupan terverifikasi di seluruh Qur'an: 2.704 kemunculan di teks
 *  imlaei Quran.com (2.816 di teks AlQuran Cloud quran-simple — selisih
 *  112 adalah basmalah yang di imlaei tidak termasuk teks ayat).
 *  Dua bentuk: (A) alif + lam + lam + syaddah + vokal + ha; (B) lam
 *  (+ syaddah) + kasrah + lam + syaddah + vokal + ha — li + Allah
 *  dengan alif elided, mis. لِلَّهِ dan لِّلَّهِ (14 tempat, syaddah
 *  pada lam li). Lookahead setelah ha (vokal/tanwin, lalu opsional
 *  meem+syaddah+vokal untuk اللَّهُمَّ, lalu spasi / tanda waqaf /
 *  akhir string) mengeluarkan اللَّهْوِ (ha+sukun) dan اللَّهَبِ
 *  (ha+vokal+huruf). Idempoten: setelah U+0670 tersisip, pola tidak
 *  cocok lagi (ha tidak lagi langsung setelah vokal).
 *  URUTAN DIAKRITIK (2026-12-01): teks Qur'an (imlaei + tertanam)
 *  menulis syaddah DULU baru vokal (kanonik), tapi teks doa/wirid
 *  yang diketik tangan di lib/data.ts menulis vokal DULU baru syaddah
 *  (52 kemunculan kata Allah, termasuk 2 basmalah hardcoded) — regex
 *  menerima KEDUA urutan itu dan menormalisasi keluarannya ke urutan
 *  kanonik (syaddah + vokal + alif kecil + ha).
 *  FATHAH DIHAPUS BILA ADA ALIF KECIL (Adam 2026-12-01, lanjutan:
 *  "kalo dah ada alif kecil, yang fathah biasa dihapus, biar gak
 *  menganggu. Kalo dua duanya ada, kayak ketumpuk tumpuk" — berlaku
 *  juga untuk kata lain, bukan cuma kata Allah). Bila sebuah huruf
 *  membawa alif kecil (U+0670), fathah biasa (U+064E) pada huruf
 *  yang sama DIHAPUS — jangan tampil dua-duanya menumpuk. Bacaan
 *  TIDAK berubah: alif kecil itu sendiri vokal panjang "aa"-nya
 *  (fathah-nya redundan). Cakupan terverifikasi di seluruh Qur'an:
 *  4.010 pasangan fathah+alif kecil (2.704 kata Allah + 1.306 kata
 *  lain yang memang sudah ber-alif kecil di teks imlai: ذَٰلِكَ,
 *  وَلَٰكِن, أُولَٰٓئِكَ, إِلَٰهَ, الرَّحْمَٰنِ, هَٰذَا, dll).
 *  1.909 alif kecil sesudah alef maksura (عَلَىٰ, مُوسَىٰ) TIDAK
 *  disentuh — tidak ada fathah di sana (yang langsung mendahului
 *  alif kecil adalah alef maksura, bukan fathah). Data membuktikan
 *  TIDAK ADA alif kecil yang didahului dhamah/kasrah di seluruh
 *  Qur'an — hanya fathah. Langkah ini jalan SETELAH penyisipan
 *  alif kecil kata Allah, dan idempoten (sekali dihapus, tidak ada
 *  lagi fathah sebelum alif kecil). */
const ALLAH_DAGGER_RE =
  /([\u0627\u0622\u0671]\u0644\u0644|\u0644\u0651?\u0650\u0644)(?:\u0651([\u064e\u064f\u0650])|([\u064e\u064f\u0650])\u0651)\u0647(?=[\u064e\u064f\u0650\u064b\u064c\u064d](?:\u0645(?:\u0651[\u064e\u064f\u0650]|[\u064e\u064f\u0650]\u0651))?(?:[ \u06d6-\u06dc\u06dd\u06de\u06e9\u200c]|$))/g;

/** HARAKAT HAMZAH WASHAL SAAT IBTIDA' (Adam 2026-12-18: As-Saffat
 *  37:22 tampil "احْشُرُوا" tanpa harakat pada alif pertama; audit
 *  menyeluruh atas perintah Adam sesudahnya).
 *  Teks imlaei Quran.com menulis hamzah washal TANPA harakat
 *  (ٱ di Uthmani juga tanpa vokal), sedangkan Mushaf Standar
 *  Indonesia (MSI/Kemenag) memberi harakat ibtida'-nya: اُحْشُرُوا.
 *  Audit seluruh Qur'an (teks imlaei vs MSI equran.id):
 *  - 206 awal ayat berawalan hamzah washal tanpa harakat: 63 alif +
 *    huruf sukun (احْشُرُوا، الْحَمْدُ، اهْدِنَا), 137 alif + lam
 *    syaddah (الَّذِينَ، الشَّهْرُ، اللَّهُ), 6 fi'il syaddah
 *    (اتَّبِعْ). Kaidah ibtida': kata sandang al- + الَّذِي + اللَّه
 *    = fathah (اَلْحَمْدُ، اَلَّذِينَ، اَللّٰهُ); fi'il yang huruf
 *    ketiganya dammah = dammah (اُحْشُرُوا، اُدْعُوا); selain itu
 *    kasrah (اِهْدِنَا، اِقْرَأْ، اِتَّبِعْ). MSI equran.id memberi
 *    harakat persis kaidah ini pada 57/63 pola sukun dan 65/137
 *    pola lam syaddah (sisanya di equran.id juga kosong — datanya
 *    tidak konsisten, kaidahnya tetap sama).
 *  - 20 kata washal tepat sesudah tanda waqaf di tengah ayat
 *    (ۚ الْحَمْدُ 16:75, ۚ ادْخُلُوا 7:49) — ibtida' sesudah waqaf,
 *    harakat yang sama. Di luar itu (wasal) hamzah washal memang
 *    gugur dan TIDAK berharakat: 4.000+ kata tengah ayat dibiarkan.
 *  - Huruf konsonan tanpa tanda lain di teks (د pada أَرَدتُّمْ,
 *    lam syamsiyah, nun sakinah idgham, huruf muqatta'at) adalah
 *    konvensi mushaf, bukan harakat hilang — tidak disentuh.
 *  Kata sandang qamariyah dikenali dari lam sukun + huruf
 *  qamariyah; fi'il bentuk VIII اِلْتَـ (ta' syamsiyah) jatuh ke
 *  kasrah. ائْتُونِي (46:4, hamzah qatha' di kursi ya') dikecualikan.
 *  Idempoten: sesudah harakat tersisip, pola tidak cocok lagi. */
const QAMARIYAH = new Set([..."ابجحخعغفقكمهويأإآ"]);
// Awalan ibtida': awal string (boleh didahului penanda juz ۞) atau
// tepat sesudah tanda waqaf + spasi. Grup: 1=awalan, 2=huruf kedua,
// 3=sukun/syaddah, 4=huruf ketiga, 5=harakat huruf ketiga.
// Urutan diakritik dua-duanya diterima: teks Qur'an syaddah dulu baru
// vokal (الَّذِينَ = lam+syaddah+fathah), teks doa ketik tangan vokal
// dulu baru syaddah (lam+fathah+syaddah).
const WASL_IBTIDA_RE =
  /(^|[\u06d6-\u06dc]\s+|\u06de\s+)\u0627(?![\u064e\u064f\u0650])(?=(.)((?:[\u064e\u064f\u0650])?[\u0652\u0651]|\u0644(?=\u0651))(.)?([\u064e\u064f\u0650])?)/g;

function addWaslIbtidaVowels(s: string): string {
  const withMarkedSecond = s.replace(
    WASL_IBTIDA_RE,
    (whole, prefix: string, second: string, mark: string, third?: string, thirdVowel?: string) => {
      if (second === "\u0626" || second === "\u0624") return whole; // ائْتُونِي
      const isArticle =
        second === "\u0644" &&
        (mark.includes("\u0651") || // الَّذِينَ / الشَّهْرُ (lam syamsiyah)
          mark === "\u0644" || // اللَّهُ (lam kedua + syaddah)
          (third != null && QAMARIYAH.has(third))); // الْحَمْدُ
      const vowel = isArticle
        ? "\u064e"
        : second === "\u0633" && third === "\u0645" // اِسْمُهُ (3:45)
          ? "\u0650"
          : thirdVowel === "\u064f"
            ? "\u064f"
            : "\u0650";
      return `${prefix}\u0627${vowel}`;
    }
  );
  // Audit harakat 2026-12-22: dua pola washal yang lolos dari regex di
  // atas karena huruf keduanya sakinah TANPA tanda (konvensi Madinah):
  // (1) kata sandang syamsiyah اَلشَّهْرُ / اَلرَّحْمٰنُ / اَلنَّارُ —
  //     lam telanjang + huruf syamsiyah bersyaddah (25 tempat di posisi
  //     ibtida'; MSI memberi fathah). Fi'il VIII اِلْتَقَى bentuknya sama
  //     tapi tidak ada di posisi ibtida' Qur'an maupun teks doa aplikasi.
  // (2) fi'il/isim huruf kedua sakinah telanjang: اُنْظُرْ (nun ikhfa
  //     sebelum ظ), اِنْفِرُوا, اِنْطَلِقُوا, اِنْتَهُوا (13 tempat) —
  //     harakat mengikuti huruf ketiga (dammah -> اُ, selain itu اِ),
  //     kecuali اِسْمُهُ (3:45) yang kasrah meski mim-nya dammah.
  // Huruf muqatta'at (الٓمٓ, الٓر) tidak cocok: lam-nya bermaddah /
  // huruf ketiganya tanpa vokal.
  return withMarkedSecond
    .replace(
      /(^|[\u06d6-\u06dc]\s+|\u06de\s+)\u0627(?![\u064e\u064f\u0650])(?=\u0644[\u0627-\u064a]\u0651)/g,
      "$1\u0627\u064e"
    )
    .replace(
      /(^|[\u06d6-\u06dc]\s+|\u06de\s+)\u0627(?![\u064e\u064f\u0650])(?=([^\u0627\u0644\s])([\u0627-\u064a])([\u064e\u064f\u0650]))/g,
      (whole, prefix: string, second: string, third: string, thirdVowel: string) => {
        const vowel =
          second === "\u0633" && third === "\u0645" // اِسْمُهُ
            ? "\u0650"
            : thirdVowel === "\u064f"
              ? "\u064f"
              : "\u0650";
        return `${prefix}\u0627${vowel}`;
      }
    );
}

export function normalizeArabicText(s: string): string {
  return addWaslIbtidaVowels(
    s
      .replace(/\u0672/g, "\u0670")
      .replace(ALLAH_DAGGER_RE, "$1\u0651$2$3\u0670\u0647")
      .replace(/\u064e\u0670/g, "\u0670")
  );
}

/** SUKUN NUN/MIM SAKINAH (Adam 2026-12-22: As-Saffat 37:146
 *  وَأَنبَتْنَا ... مِّن يَقْطِينٍ sukunnya hilang).
 *  Teks imlaei Quran.com mengikuti konvensi Mushaf Madinah: nun/mim
 *  sakinah yang dibaca idgham/ikhfa/iqlab ditulis TANPA sukun
 *  (audit seluruh Qur'an: 5.413 nun + 1.348 mim tanpa tanda).
 *  Mushaf Standar Indonesia (MSI/Kemenag, equran.id) menulis sukunnya
 *  eksplisit: وَاَنْۢبَتْنَا ... مِّنْ يَّقْطِيْنٍ, يُنْفِقُوْنَ, هُمْ.
 *  Adam membaca gaya MSI, jadi sukun dikembalikan di jalur TAMPIL
 *  Qur'an saja (hasil mapper tajwid + fallback reader/Yasin) — BUKAN
 *  di normalizeArabicText, supaya teks doa ketik tangan yang tidak
 *  full harakat tidak ikut berubah dan alignment mapper tidak bergeser.
 *  Nun/mim yang sudah berharakat (vokal/tanwin/syaddah/sukun/maddah/
 *  hamzah/dagger/sifir) tidak disentuh; idempoten. Aman untuk HTML
 *  tajwid: nun/mim di ujung span (diikuti "<") tetap diberi sukun di
 *  dalam span-nya, atribut HTML tidak mengandung huruf Arab. */
// Lookahead melewati tag HTML: di mode tajwid harakat bisa dibungkus span
// (الرَّحْم<span>ٰ</span>نِ) — tanpa ini nun/mim berharakat kena sukun
// palsu (audit 2026-12-22: 5.092 sukun palsu di HTML, plain bersih).
const SAKINAH_BARE_RE =
  /([\u0646\u0645])(?!(?:<[^>]+>)*[\u064b-\u0657\u0670\u06df\u06e0])/g;

// Audit harakat menyeluruh 2026-12-22 (seluruh 6.236 ayat, output mapper
// vs MSI equran.id + Uthmani Quran.com): kelas sukun hilang yang sama
// dengan nun/mim di atas, untuk konsonan lain yang sakinah karena idgham
// — teks imlaei/Madinah menuliskannya telanjang, MSI memberi sukun
// eksplisit: قَدْ تَّبَيَّنَ, رَبِحَتْ تِّجَارَتُهُمْ, اضْرِبْ بِّعَصَاكَ,
// أَرَدْتُّمْ, نَخْلُقْكُّمْ, تَسْتَطِعْ عَّلَيْهِ, يَلْهَثْ ذّٰلِكَ (85 tempat,
// huruf telanjang tepat sebelum huruf bersyaddah), بَسَطْتَ / فَرَّطْتُمْ /
// أَحَطْتُّ (ط sebelum ت, 4 tempat), قُلْ لَّكُمْ / بَلْ لَّعَنَهُمْ
// (lam sebelum lam bersyaddah antar-kata, 110 tempat; lam syamsiyah
// menyatu اَلشَّمْسُ TIDAK diberi sukun di MSI, jadi dikecualikan),
// عَصَوْا / أَوْ (waw diftong sesudah fathah telanjang, 18 tempat), dan
// فَارْغَبْ / وَاقْتَرِبْ di akhir ayat (2 tempat). Total ±219 sukun.
// FULL MSI (Adam 2026-12-23 dini hari: "Berarti apik full" — gaya
// mushaf Indonesia penuh): sukun madd وَْ/يْ (فِيْهِ, كَانُوْا; kecuali
// أُولٰئِكَ/أُولِي yang waw-nya tanpa sukun di MSI), syaddah idgham
// pada ي/و/م/ن/ل/ر sesudah nun sakinah/tanwin antar-kata (مِنْ
// رَّبِّهِمْ, هُدًى لِّلْمُتَّقِيْنَ) + mim+mim (لَهُمْ مَّثَلًا),
// tanda iqlab ۢ sesudah nun sakinah/tanwin sebelum ba
// (وَاَنْۢبَتْنَا, مُحِيْطٌۢ بِالْكٰفِرِيْنَ), dan harakat huruf
// muqatta'at awal surah (الٓمّٓ, حٰمٓ, طٰهٰ, يٰسٓ). Alif kecil ejaan
// madd (كِتٰب, الْعٰلَمِيْنَ) leksikal — ditempatkan mapper dari teks
// MSI (lib/tajweed-map.ts), bukan aturan di sini.
const IDGHAM_BARE_RE =
  /([\u0628\u062a\u062b\u062f\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0639\u063a\u0641\u0642\u0643\u0647])(?=(?:<[^>]+>|\s|[\u06d6-\u06dc])*[\u0627-\u064a]\u0651)/g;
const LAM_LAM_BARE_RE = /\u0644(?=(?:<[^>]+>)*\s(?:<[^>]+>)*\u0644\u0651)/g;
const WAW_DIPHTHONG_BARE_RE =
  /(?<=\u064e)\u0648(?!(?:<[^>]+>)*[\u064b-\u0657\u0670\u06df\u06e0])/g;
const TAH_TEH_BARE_RE = /\u0637(?=(?:<[^>]+>)*\u062a[\u064e\u064f\u0650])/g;
const AYAH_END_BARE_RE =
  /([\u064e\u064f\u0650])((?:<[^>]+>)*)([\u0628\u062a\u062b\u062f\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0639\u063a\u0641\u0642\u0643\u0647])(?=(?:<[^>]+>|\s|[\u06d6-\u06dc\u06e9])*$)/g;

// Sukun madd: waw telanjang sesudah dammah / yeh telanjang sesudah
// kasrah (tag HTML boleh menyela vokal dan huruf madd-nya).
const MADD_WAW_BARE_RE =
  /(?<=\u064f(?:<[^>]+>)*)\u0648(?!(?:<[^>]+>)*[\u064b-\u0657\u0670\u06df\u06e0])/g;
const MADD_YEH_BARE_RE =
  /(?<=\u0650(?:<[^>]+>)*)\u064a(?!(?:<[^>]+>)*[\u064b-\u0657\u0670\u06df\u06e0])/g;
// Pengecualian أُولٰئِكَ / أُولِي / أُولُوا: waw sesudah hamzah dammah
// sebelum lam TIDAK bersukun di MSI — kembalikan.
const ULU_WAW_RE =
  /([\u0623\u0627](?:<[^>]+>)*\u064f(?:<[^>]+>)*)\u0648\u0652(?=(?:<[^>]+>)*\u0644)/g;
// Syaddah idgham antar-kata: nun sakinah / tanwin (tanwin fathah boleh
// diikuti alif/alef maksura) + spasi + ي/و/م/ن/ل/ر berharakat tanpa
// syaddah. Tanda waqaf di antara = waqaf, tidak di-idgham-kan.
const IDGHAM_SHADDA_RE =
  /(\u0646\u0652|[\u064b\u064c\u064d][\u0627\u0649]?|[\u064c\u064d])((?:<[^>]+>)*\s(?:<[^>]+>)*)([\u064a\u0648\u0645\u0646\u0644\u0631])(?=(?:<[^>]+>)*[\u064e\u064f\u0650])/g;
const MIM_MIM_SHADDA_RE =
  /(\u0645\u0652)((?:<[^>]+>)*\s(?:<[^>]+>)*)(\u0645)(?=(?:<[^>]+>)*[\u064e\u064f\u0650])/g;
// Iqlab: nun sakinah / tanwin tepat sebelum ba (dalam kata atau
// antar-kata) diberi ۢ (U+06E2) sesudah sukun/tanwin-nya.
const IQLAB_NUN_RE =
  /(\u0646\u0652)(?=(?:<[^>]+>)*\s?(?:<[^>]+>)*\u0628(?:<[^>]+>)*\u0651?(?:<[^>]+>)*[\u064e\u064f\u0650])/g;
const IQLAB_TANWIN_RE =
  /([\u064b\u064c\u064d])(?=(?:<[^>]+>)*\u0651?(?:<[^>]+>)*[\u0627\u0649]?(?:<[^>]+>)*\s(?:<[^>]+>)*\u0628(?:<[^>]+>)*\u0651?(?:<[^>]+>)*[\u064e\u064f\u0650])/g;

function addMuqattaatMarks(s: string): string {
  // Hanya teks polos di awal ayat (HTML tajwid: huruf muqatta'at
  // dibungkus span madda; pola polos tidak cocok dan dibiarkan —
  // maddah-nya sudah tampil dari mapper).
  if (s.includes("<")) {
    const T = "(?:<[^>]+>)*";
    return s
      .replace(new RegExp(`^(${T}\u0627${T}\u0644\u0653\u0645)(\u0653)`), "$1\u0651$2")
      .replace(new RegExp(`^(${T}\u0627${T}\u0644\u0653${T}\u0631)(?=${T}[\\s\u06d6-\u06dc]|$)`), "$1\u0670")
      .replace(new RegExp(`^(${T}\u0627${T}\u0644\u0653\u0645\u0651\u0653${T}\u0631)(?=${T}[\\s\u06d6-\u06dc]|$)`), "$1\u0670")
      .replace(new RegExp(`^(${T}\u062d)(${T}\u0645\u0653)`), "$1\u0670$2")
      .replace(new RegExp(`^(${T}\u0637)(${T}\u0647)(?=${T}[\\s\u06d6-\u06dc]|$)`), "$1\u0670$2\u0670")
      .replace(new RegExp(`^(${T}\u0637)(${T}\u0633\u0653\u0645)(\u0653)`), "$1\u0670$2\u0651$3")
      .replace(new RegExp(`^(${T}\u0637)(${T}\u0633\u0653)(?=${T}[\\s\u06d6-\u06dc]|$)`), "$1\u0670$2")
      .replace(new RegExp(`^(${T}\u064a)(${T}\u0633\u0653)`), "$1\u0670$2")
      .replace(
        new RegExp(`^(${T}\u0643\u0653${T}\u0647)(${T}\u064a)(${T}\u0639\u0653\u0635\u0653)`),
        "$1\u0670$2\u0670$3"
      );
  }
  return s
    .replace(/^(\u06de\s*)?\u0627\u0644\u0645(?=[\u0635\u0631\s\u06d6-\u06dc]|$)/, "$1\u0627\u0644\u0653\u0645\u0651\u0653")
    .replace(/^(\u06de\s*)?\u0627\u0644\u0631(?=[\s\u06d6-\u06dc]|$)/, "$1\u0627\u0644\u0653\u0631\u0670")
    .replace(/^(\u06de\s*)?\u062d\u0645(?=[\s\u06d6-\u06dc]|$)/, "$1\u062d\u0670\u0645\u0653")
    .replace(/^(\u06de\s*)?\u0637\u0633\u0645(?=[\s\u06d6-\u06dc]|$)/, "$1\u0637\u0670\u0633\u0653\u0645\u0651\u0653")
    .replace(/^(\u06de\s*)?\u0637\u0633(?=[\s\u06d6-\u06dc]|$)/, "$1\u0637\u0670\u0633\u0653")
    .replace(/^(\u06de\s*)?\u064a\u0633(?=[\s\u06d6-\u06dc]|$)/, "$1\u064a\u0670\u0633\u0653")
    .replace(/^(\u06de\s*)?\u0643\u0647\u064a\u0639\u0635(?=[\s\u06d6-\u06dc]|$)/, "$1\u0643\u0653\u0647\u0670\u064a\u0670\u0639\u0653\u0635\u0653")
    .replace(/^(\u06de\s*)?([\u0635\u0642\u0646])(?=[\s\u06d6-\u06dc]|$)/, "$1$2\u0653")
    .replace(/^(\u06de\s*)?\u0627\u0644\u0653\u0645\u0653(?=[\u0635\u0631\s\u06d6-\u06dc]|$)/, "$1\u0627\u0644\u0653\u0645\u0651\u0653")
    .replace(/^(\u06de\s*)?\u0627\u0644\u0653\u0631(?=[\s\u06d6-\u06dc]|$)/, "$1\u0627\u0644\u0653\u0631\u0670")
    .replace(/^(\u06de\s*)?\u0627\u0644\u0653\u0645\u0651\u0653\u0631(?=[\s\u06d6-\u06dc]|$)/, "$1\u0627\u0644\u0653\u0645\u0651\u0653\u0631\u0670")
    .replace(/^(\u06de\s*)?\u062d\u0645\u0653(?=[\s\u06d6-\u06dc]|$)/, "$1\u062d\u0670\u0645\u0653")
    .replace(/^(\u06de\s*)?\u0637\u0647(?=[\s\u06d6-\u06dc]|$)/, "$1\u0637\u0670\u0647\u0670")
    .replace(/^(\u06de\s*)?\u0637\u0633\u0653\u0645\u0653(?=[\s\u06d6-\u06dc]|$)/, "$1\u0637\u0670\u0633\u0653\u0645\u0651\u0653")
    .replace(/^(\u06de\s*)?\u0637\u0633\u0653(?=[\s\u06d6-\u06dc]|$)/, "$1\u0637\u0670\u0633\u0653")
    .replace(/^(\u06de\s*)?\u064a\u0633\u0653(?=[\s\u06d6-\u06dc]|$)/, "$1\u064a\u0670\u0633\u0653")
    .replace(
      /^(\u06de\s*)?\u0643\u0653\u0647\u064a\u0639\u0653\u0635\u0653(?=[\s\u06d6-\u06dc]|$)/,
      "$1\u0643\u0653\u0647\u0670\u064a\u0670\u0639\u0653\u0635\u0653"
    );
}

export function restoreSakinahSukun(s: string): string {
  const withSukun = addMuqattaatMarks(
    s
      .replace(SAKINAH_BARE_RE, "$1\u0652")
      .replace(IDGHAM_BARE_RE, "$1\u0652")
      .replace(LAM_LAM_BARE_RE, "\u0644\u0652")
      .replace(WAW_DIPHTHONG_BARE_RE, "\u0648\u0652")
      .replace(TAH_TEH_BARE_RE, "\u0637\u0652")
      .replace(AYAH_END_BARE_RE, "$1$2$3\u0652")
      .replace(MADD_WAW_BARE_RE, "\u0648\u0652")
      .replace(MADD_YEH_BARE_RE, "\u064a\u0652")
      .replace(ULU_WAW_RE, "$1\u0648")
      .replace(IDGHAM_SHADDA_RE, "$1$2$3\u0651")
      .replace(MIM_MIM_SHADDA_RE, "$1$2$3\u0651")
      .replace(IQLAB_NUN_RE, "$1\u06e2")
      .replace(IQLAB_TANWIN_RE, "$1\u06e2")
  );
  // Tanda waqaf MSI yang disisipkan mapper menciptakan posisi ibtida'
  // baru di tengah ayat (هُوَۚ اَلْحَيُّ, إِبْلِيسَۗ اِسْتَكْبَرَ,
  // ۖ اِسْمُهُ) — harakat washal-nya baru bisa diberikan di hasil akhir
  // ini, sesudah waqaf ada. Di HTML alif washal dibungkus span
  // tj-ham_wasl; sisipkan vokal di dalam span itu bila teks polos di
  // sekitarnya menunjukkan posisi ibtida' (awal ayat / sesudah waqaf).
  if (!withSukun.includes("<")) return addWaslIbtidaVowels(withSukun);
  return withSukun.replace(
    /(<span class="tj tj-ham_wasl">\u0627)(<\/span>)/g,
    (whole, open: string, close: string, offset: number, full: string) => {
      const before = full
        .slice(0, offset)
        .replace(/<[^>]+>/g, "")
        .trimEnd();
      const atIbtida =
        before === "" ||
        before === "\u06de" ||
        /[\u06d6-\u06dc]$/.test(before);
      if (!atIbtida) return whole;
      const after = full
        .slice(offset + whole.length)
        .replace(/<[^>]+>/g, "");
      const probe = `\u0627${after}`;
      const voweled = addWaslIbtidaVowels(probe);
      if (voweled === probe || voweled[1] == null) return whole;
      return `${open}${voweled[1]}${close}`;
    }
  );
}

export const READER_FONT_SIZES: ReaderFontSize[] = ["md", "lg", "xl", "xxl"];

export const READER_FONT_SIZE_LABELS: Record<ReaderFontSize, string> = {
  md: "A-",
  lg: "A",
  xl: "A+",
  xxl: "A++",
};

/** Kelas ukuran teks Arab (mushaf/doa/wirid) per pilihan. */
export const ARABIC_SIZE_CLASS: Record<ReaderFontSize, string> = {
  md: "text-[24px]",
  lg: "text-[28px]",
  xl: "text-[32px]",
  xxl: "text-[40px]",
};

/** Kelas ukuran teks Latin/terjemahan per pilihan (skala mengikuti Arab). */
export const BODY_SIZE_CLASS: Record<ReaderFontSize, string> = {
  md: "text-sm",
  lg: "text-base",
  xl: "text-lg",
  xxl: "text-xl",
};

const FONT_SIZE_KEY = "abee-reader-font-size-v1";

function readSavedSize(): ReaderFontSize {
  if (typeof window === "undefined") return "lg";
  try {
    const s = window.localStorage.getItem(FONT_SIZE_KEY);
    if (s === "md" || s === "lg" || s === "xl" || s === "xxl") return s;
  } catch {
    // penyimpanan tidak tersedia — pakai default
  }
  return "lg";
}

/** Ukuran teks baca bersama — tersimpan, jadi pengguna (termasuk lansia)
 *  tidak perlu mengatur ulang setiap kali buka. Dibaca di useEffect supaya
 *  render pertama sama dengan server (tanpa hydration mismatch). */
export function useReaderFontSize() {
  const [size, setSizeState] = useState<ReaderFontSize>("lg");
  useEffect(() => {
    setSizeState(readSavedSize());
  }, []);
  const setSize = useCallback((s: ReaderFontSize) => {
    setSizeState(s);
    try {
      window.localStorage.setItem(FONT_SIZE_KEY, s);
    } catch {
      // abaikan
    }
  }, []);
  return {
    size,
    setSize,
    arabicClass: ARABIC_SIZE_CLASS[size],
    bodyClass: BODY_SIZE_CLASS[size],
  };
}

/** Layar penuh: Fullscreen API bila tersedia; bila tidak (mis. Safari iOS —
 *  iPhone tidak mendukung Fullscreen API untuk elemen biasa), fallback ke
 *  mode baca penuh berbasis CSS. Satu tombol, dua jalur — pengguna tidak
 *  perlu tahu bedanya. */
export function useFullscreen() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [nativeActive, setNativeActive] = useState(false);
  const [cssActive, setCssActive] = useState(false);
  const active = nativeActive || cssActive;

  useEffect(() => {
    const onChange = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element };
      const el = doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
      setNativeActive(el != null && el === ref.current);
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);

  // Esc keluar dari mode baca penuh CSS (native sudah ditangani browser).
  useEffect(() => {
    if (!cssActive) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCssActive(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [cssActive]);

  const toggle = useCallback(async () => {
    if (cssActive) {
      setCssActive(false);
      return;
    }
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // abaikan
      }
      return;
    }
    const el = ref.current;
    if (!el) return;
    const request =
      el.requestFullscreen?.bind(el) ??
      (
        el as unknown as {
          webkitRequestFullscreen?: () => Promise<void>;
        }
      ).webkitRequestFullscreen?.bind(el);
    if (!request) {
      setCssActive(true);
      return;
    }
    try {
      await request();
    } catch {
      setCssActive(true);
    }
  }, [cssActive]);

  return { ref, active, cssActive, toggle };
}

/** Kelas wadah saat mode baca penuh CSS aktif (latar mengikuti tema). */
export const CSS_FULLSCREEN_CLASS =
  "fixed inset-0 z-[100] overflow-y-auto bg-[#f4f5f3] px-4 py-4 dark:bg-[#0a0a0a]";
