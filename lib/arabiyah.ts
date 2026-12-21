export type Modul = { id:string; label:string; arab:string; desc:string; prompt:string; contoh:string };
export const MODUL: Modul[] = [
 {id:"guru",label:"Guru Bahasa Arab",arab:"المعلم",desc:"Tanya pelajaran bahasa Arab dari dasar sampai lanjut.",prompt:"Jawab sebagai guru bahasa Arab untuk penutur Indonesia. Jelaskan bertahap, beri contoh berharakat dan latihan singkat.",contoh:"Jelaskan perbedaan jumlah ismiyyah dan fi'liyyah untuk pemula"},
 {id:"mufradat",label:"Kamus Mufradat",arab:"المفردات",desc:"Makna, sinonim, antonim, jamak, akar kata, contoh kalimat.",prompt:"Beri makna kontekstual, sinonim, antonim, bentuk mufrad-tatsniyah-jamak, akar kata, dan contoh kalimat berharakat.",contoh:"كتاب"},
 {id:"nahwu",label:"Nahwu",arab:"النحو",desc:"Mubtada-khabar, inna-kana, maf'ul bih, idhafah, dan lainnya.",prompt:"Ajarkan kaidah nahwu sistematis: definisi, tanda, contoh berharakat, pengecualian, latihan.",contoh:"Jelaskan inna dan saudara-saudaranya"},
 {id:"sharaf",label:"Sharaf",arab:"الصرف",desc:"Wazan, tasrif, isim fa'il/maf'ul, mashdar.",prompt:"Analisis sharaf: akar kata, wazan, bab, tasrif, isim fa'il, isim maf'ul, mashdar.",contoh:"كتب"},
 {id:"irab",label:"I'rab Kata per Kata",arab:"الإعراب",desc:"Bedah kedudukan tiap kata, tanda i'rab, dan alasannya.",prompt:"I'rab kata per kata dalam tabel: kata, jenis, kedudukan, tanda i'rab, alasan. Jangan mengubah teks Arab pengguna.",contoh:"إِنَّ الْعِلْمَ نُورٌ"},
 {id:"balaghah",label:"Balaghah",arab:"البلاغة",desc:"Tasybih, majaz, kinayah, dan keindahan uslub.",prompt:"Jelaskan unsur balaghah, jenisnya, sisi keindahan, dan contoh pembanding.",contoh:"العلم نور"},
 {id:"koreksi",label:"Koreksi Imla & Kitabah",arab:"الكتابة",desc:"Perbaiki nahwu, sharaf, imla, dan uslub tulisanmu.",prompt:"Koreksi teks: tampilkan versi perbaikan, daftar kesalahan dan alasannya, tanpa mengubah maksud.",contoh:"انا يذهب الى المدرسة"},
 {id:"terjemah",label:"Terjemahan",arab:"الترجمة",desc:"Arab ↔ Indonesia yang natural dan akurat.",prompt:"Terjemahkan secara natural, beri alternatif bila ambigu, jelaskan istilah kunci.",contoh:"طلب العلم فريضة"},
];
export const MATERI = [
 {judul:"Jumlah Ismiyyah",arab:"الْعِلْمُ نُورٌ",isi:"Kalimat diawali isim: mubtada' (الْعِلْمُ) + khabar (نُورٌ), keduanya marfu'."},
 {judul:"Jumlah Fi'liyyah",arab:"كَتَبَ الطَّالِبُ الدَّرْسَ",isi:"Diawali fi'il: كَتَبَ fi'il madhi, الطَّالِبُ fa'il marfu', الدَّرْسَ maf'ul bih manshub."},
 {judul:"Inna",arab:"إِنَّ الْعِلْمَ نُورٌ",isi:"Inna menashabkan isimnya (الْعِلْمَ) dan merafa'kan khabarnya (نُورٌ)."},
 {judul:"Idhafah",arab:"كِتَابُ الطَّالِبِ",isi:"Mudhaf (كِتَابُ) tanpa tanwin/alif-lam, mudhaf ilaih (الطَّالِبِ) majrur."},
 {judul:"Sharaf: كتب",arab:"كَتَبَ يَكْتُبُ كَاتِبٌ مَكْتُوبٌ كِتَابَةٌ",isi:"Akar ك-ت-ب: madhi, mudhari', isim fa'il, isim maf'ul, mashdar."},
 {judul:"Balaghah: Tasybih",arab:"الْعِلْمُ كَالنُّورِ",isi:"Ilmu diserupakan dengan cahaya; kaf adalah adat tasybih."},
];

export const KAMUS: Record<string,{arti:string;sinonim:string;antonim:string;jamak:string;akar:string;contoh:string}> = {
 "كتاب":{arti:"buku",sinonim:"مُجَلَّد",antonim:"-",jamak:"كُتُب",akar:"ك-ت-ب",contoh:"هٰذَا كِتَابٌ جَدِيدٌ"},
 "علم":{arti:"ilmu/pengetahuan",sinonim:"مَعْرِفَة",antonim:"جَهْل",jamak:"عُلُوم",akar:"ع-ل-م",contoh:"الْعِلْمُ نُورٌ"},
 "طالب":{arti:"pelajar/siswa",sinonim:"تِلْمِيذ",antonim:"أُسْتَاذ",jamak:"طُلَّاب",akar:"ط-ل-ب",contoh:"الطَّالِبُ مُجْتَهِدٌ"},
 "مدرسة":{arti:"sekolah",sinonim:"مَعْهَد",antonim:"-",jamak:"مَدَارِس",akar:"د-ر-س",contoh:"الْمَدْرَسَةُ قَرِيبَةٌ"},
 "نور":{arti:"cahaya",sinonim:"ضِيَاء",antonim:"ظُلْمَة",jamak:"أَنْوَار",akar:"ن-و-ر",contoh:"نُورُ الْعِلْمِ"},
 "درس":{arti:"pelajaran",sinonim:"حِصَّة",antonim:"-",jamak:"دُرُوس",akar:"د-ر-س",contoh:"الدَّرْسُ سَهْلٌ"},
};
const strip=(s:string)=>s.replace(/[\u064B-\u065F\u0670]/g,"").replace(/^ال/,"").trim();
export function analisisLokal(modul:string, teks:string):string{
 const t=teks.trim(); const kata=t.split(/\s+/).filter(Boolean);
 if(modul==="mufradat"){
   const k=KAMUS[strip(t)];
   return k?`Makna: ${k.arti}\nSinonim: ${k.sinonim}\nAntonim: ${k.antonim}\nJamak: ${k.jamak}\nAkar kata: ${k.akar}\nContoh: ${k.contoh}`:"Kata belum ada di kamus lokal. Coba: كتاب، علم، طالب، مدرسة، نور، درس.";
 }
 if(modul==="irab"){
   return kata.map((w,i)=>{
     const s=strip(w);
     if(["إن","أن","كأن","لكن","ليت","لعل"].includes(s)) return `${w}: huruf nasakh, menashabkan isim dan merafa'kan khabar.`;
     if(i===0 && /َ$/.test(w)) return `${w}: fi'il madhi mabni fathah.`;
     if(/ُ$|ٌ$/.test(w)) return `${w}: marfu' (dhammah/tanwin dhammah) — mubtada'/khabar/fa'il sesuai posisi.`;
     if(/َ$|ًا$/.test(w)) return `${w}: manshub (fathah) — maf'ul bih/isim inna sesuai posisi.`;
     if(/ِ$|ٍ$/.test(w)) return `${w}: majrur (kasrah) — mudhaf ilaih atau setelah huruf jar.`;
     return `${w}: beri harakat akhir untuk menentukan i'rabnya.`;
   }).join("\n")+"\n\nAnalisis aturan lokal, cek guru untuk teks panjang.";
 }
 if(modul==="sharaf"){
   const k=KAMUS[strip(t)];
   return k?`Akar kata ${t}: ${k.akar}\nJamak: ${k.jamak}\nContoh: ${k.contoh}`:"Coba akar dari kamus lokal: كتاب، علم، طالب، مدرسة، نور، درس.";
 }
 if(modul==="koreksi"){
   let r=t.replace(/انا يذهب/g,"أَنَا أَذْهَبُ").replace(/الى/g,"إِلَى");
   return r!==t?`Perbaikan: ${r}\nCatatan: dhomir أَنَا pasangannya fi'il أَذْهَبُ, dan إِلَى ditulis dengan hamzah.`:"Belum ditemukan pola kesalahan lokal. Periksa harakat akhir tiap kata.";
 }
 if(modul==="terjemah"){
   const k=KAMUS[strip(t)];
   return k?`${t} = ${k.arti}`:"Terjemahan lokal tersedia untuk kata di kamus: كتاب، علم، طالب، مدرسة، نور، درس.";
 }
 if(modul==="balaghah"){
   return t.includes("ك")?"Ada kaf tasybih: unsur penyerupaan, sebut musyabbah, musyabbah bih, dan wajah syabah.":"Cari adat tasybih (ك، مثل، كأن) atau majaz/kinayah pada teks.";
 }
 const m=MATERI.find(x=>t.toLowerCase().includes(x.judul.toLowerCase().split(":")[0]));
 return m?`${m.judul}\n${m.arab}\n${m.isi}`:"Pilih materi dasar di bawah, atau pakai modul Mufradat/I'rab/Sharaf untuk analisis lokal.";
}
