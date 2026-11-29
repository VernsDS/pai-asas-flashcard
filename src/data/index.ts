import { EssayGuide, FlashcardDeck, SubjectId } from '../types/flashcard';
import { deck1 } from './deck1';
import { deck2 } from './deck2';
import { deck3 } from './deck3';
import { deck4 } from './deck4';
import { deck5 } from './deck5';
import { deck6 } from './deck6';
import { deck7 } from './deck7';
import { deck8 } from './deck8';
import { mtkBab1 } from './mtk1';
import { mtkBab2 } from './mtk2';
import { mtkBab3 } from './mtk3';
import { mtkBab4 } from './mtk4';
import { mtkFinal } from './mtk5';

const PAI_ESSAY_GUIDES: Record<string, EssayGuide> = {
  'bab-1-alquran-sunah': {
    title: 'MATERI KHUSUS ESSAY: Bab 1 Al-Qur\'an & Hadis (Wajib Hafal)',
    intro: 'Poin-poin di bawah ini adalah jawaban inti yang wajib muncul di soal Essay Bab 1 agar nilai penuh.',
    items: [
      {
        label: '1. Definisi Al-Qur\'an (Bahasa & Istilah)',
        formulaOrCore: 'Bahasa: qara\'a (bacaan) | Istilah: wahyu Allah, mukjizat Nabi Muhammad saw., tertulis dalam mushaf (al-Fatihah s.d. an-Nas), mutawatir, membacanya ibadah.',
        exampleStep: 'Pastikan ke-5 unsur definisi istilah disebut lengkap saat menjawab essay.',
      },
      {
        label: '2. Beda Alif Lam Syamsiyyah vs Qamariyyah',
        formulaOrCore: 'Syamsiyyah (Idgam, 14 huruf): suara Lam melebur, ada tasydid | Qamariyyah (Izhar, 14 huruf): suara Lam jelas, bersukun.',
        exampleStep: 'Contoh hafalan aman: Syamsiyyah (الرَّسُوْلُ, الشَّمْسُ), Qamariyyah (الْحَمْدُ, الْكِتٰبُ).',
      },
      {
        label: '3. Empat Fungsi Hadis (4 Bayan)',
        formulaOrCore: 'Taqrir (memperkuat) | Tafsir (merinci ayat mujmal/mutlaq/\'am) | Tasyri\' (hukum baru seperti zakat fitrah) | Nasakh (membatalkan ketentuan lama demi kemaslahatan).',
        exampleStep: 'Hafalkan kata kunci: Perkuat - Rinci - Hukum Baru - Batalkan.',
      },
    ],
  },
  'bab-2-asmaul-husna': {
    title: 'MATERI KHUSUS ESSAY: Bab 2 Al-Asma\' al-Husna (Wajib Hafal)',
    intro: 'Kuasai arti tepat dan contoh perilaku pelajar SMP untuk keempat Asmaul Husna berikut.',
    items: [
      {
        label: '1. Pengertian & Dalil Al-Asma\' al-Husna',
        formulaOrCore: 'Al-Asma\' (nama-nama) + al-Husna (terbaik/indah), populer 99 nama | Dalil: Q.S. al-A\'raf/7:180.',
        exampleStep: 'Sebutkan perintah berdoa dengan menyebut Al-Asma\' al-Husna.',
      },
      {
        label: '2. Empat Asmaul Husna & Penerapannya',
        formulaOrCore: 'Al-\'Alim (Maha Tahu -> tekun belajar, tidak menyontek) | Al-Khabir (Maha Memberitahu/Teliti -> cek info, muraqabah) | As-Sami\' (Maha Mendengar -> simak guru, santun) | Al-Bashir (Maha Melihat -> mawas diri, visioner).',
        exampleStep: 'Tulis arti dulu lalu langsung sambungkan dengan 1 contoh nyata di sekolah.',
      },
    ],
  },
  'bab-3-salat-zikir': {
    title: 'MATERI KHUSUS ESSAY: Bab 3 Salat & Zikir (Wajib Hafal)',
    intro: 'Fokus pada definisi, 3 cara berzikir, 4 lafal zikir, dan perbedaan Rukun vs Sunnah Ab\'adh vs Sunnah Hai\'at.',
    items: [
      {
        label: '1. Tiga Cara Berzikir & 4 Lafal Zikir',
        formulaOrCore: 'Hati (tafakur ciptaan Allah) | Ucapan (Tasbih=Subhanallah, Tahmid=Alhamdulillah, Tahlil=Laa ilaaha illallah, Takbir=Allahu Akbar) | Perbuatan (taat perintah & jauhi larangan).',
        exampleStep: 'Jangan sampai tertukar antara Tasbih (Subhanallah) dan Tahmid (Alhamdulillah).',
      },
      {
        label: '2. Rukun Salat vs Sunnah Ab\'adh vs Sunnah Hai\'at',
        formulaOrCore: 'Rukun (wajib, ditinggal -> tidak sah: Al-Fatihah, tasyahud akhir) | Sunnah Ab\'adh (lupa -> sujud sahwi: tasyahud awal, qunut) | Sunnah Hai\'at (ditinggal -> tetap sah tanpa sujud sahwi: iftitah, surat pendek).',
        exampleStep: 'Pola ini juga menjadi kunci untuk menjawab soal kasus di Bab 4.',
      },
    ],
  },
  'bab-4-macam-sujud': {
    title: 'MATERI KHUSUS ESSAY: Bab 4 Sujud Syukur, Sahwi & Tilawah',
    intro: 'Hafalkan tabel perbandingan 3 sujud beserta doa dan langkahnya agar siap mengerjakan soal uraian.',
    items: [
      {
        label: '1. Perbandingan Hukum, Sebab & Jumlah Sujud',
        formulaOrCore: 'Semua berhukum SUNAH | Syukur: 1x luar salat (nikmat/selamat bahaya) | Sahwi: 2x sebelum salam (lupa/ragu rakaat, lupa tasyahud awal/qunut) | Tilawah: 1x dalam/luar salat (15 ayat sajdah).',
        exampleStep: 'Hanya sujud sahwi yang 2 kali; syukur dan tilawah cukup 1 kali.',
      },
      {
        label: '2. Doa Kunci & Tata Cara',
        formulaOrCore: 'Sahwi: Subhana man la yanamu wala yashu (Maha Suci Allah yang tidak tidur dan tidak lupa) | Tilawah: Sajada wajhiya lilladzi khalaqahu washawwarahu...',
        exampleStep: 'Ingat beda tilawah dalam salat (sujud 1x lalu langsung berdiri lanjut salat) vs luar salat (takbiratul ihram -> sujud 1x -> duduk tanpa tasyahud -> salam).',
      },
    ],
  },
  'bab-5-bani-umayyah': {
    title: 'MATERI KHUSUS ESSAY: Bab 5 Bani Umayyah Damaskus (661-750 M)',
    intro: 'Kuasai pendiri, khalifah besar, 5 Diwan, 3 badan hukum, dan nilai Islami yang dapat diteladani.',
    items: [
      {
        label: '1. Pendiri & Tokoh Kunci',
        formulaOrCore: 'Pendiri: Mu\'awiyah bin Abu Sufyan (silsilah bertemu Nabi pada \'Abd Manaf, ibu kota pindah ke Damaskus, sistem turun-temurun) | Adil/Zuhud/Hadis: Umar bin Abdul Aziz | Andalusia/Gibraltar: Tariq bin Ziyad.',
        exampleStep: 'Sebutkan masa kekuasaan sekitar 90 tahun (41-132 H / 661-750 M).',
      },
      {
        label: '2. Lima Diwan & Tiga Badan Hukum',
        formulaOrCore: '5 Diwan: Rasa\'il (surat), Khatam (registrasi keputusan), Kharaj (pendapatan), Barid (pos), Jund (militer) | 3 Badan Hukum: Al-Qada (kadi), Al-Hisbah (kriminal), Al-Mazalim (tertinggi/peninjau ulang).',
        exampleStep: 'Ilmu non-keagamaan pertama yang berkembang adalah ilmu kimia dan pengobatan (penerjemah: Khalid).',
      },
    ],
  },
};

const DEFAULT_FINAL_PAI_ESSAY: EssayGuide = {
  title: 'MATERI KHUSUS ESSAY FINAL PAI (Rangkuman Wajib Bab 1-5)',
  intro: 'Lima blok ringkas ini merangkum seluruh topik uraian/essay paling sering keluar pada ASAS PAI Kelas 7.',
  items: [
    {
      label: 'Bab 1 (Al-Qur\'an & Hadis)',
      formulaOrCore: 'Alif Lam Syamsiyyah (melebur/tasydid) vs Qamariyyah (jelas/sukun) + 4 Bayan Hadis (Taqrir, Tafsir, Tasyri\', Nasakh).',
      exampleStep: 'Sertakan minimal 1 contoh kata (الرَّسُوْلُ vs الْكِتٰبُ) dan contoh zakat fitrah untuk Bayan al-Tasyri\'.',
    },
    {
      label: 'Bab 2 (Asmaul Husna) & Bab 3 (Salat & Zikir)',
      formulaOrCore: 'Al-\'Alim (Maha Tahu), Al-Khabir (Teliti), As-Sami\' (Maha Mendengar), Al-Bashir (Maha Melihat) | Tasbih=Subhanallah, Tahmid=Alhamdulillah, Tahlil=Laa ilaaha illallah, Takbir=Allahu Akbar.',
      exampleStep: 'Bedakan Rukun Salat (Al-Fatihah, tasyahud akhir) vs Sunnah Ab\'adh (tasyahud awal, qunut) vs Hai\'at (iftitah, surat pendek).',
    },
    {
      label: 'Bab 4 (3 Sujud) & Bab 5 (Bani Umayyah)',
      formulaOrCore: '3 Sujud hukumnya SUNAH: Syukur (1x luar salat), Sahwi (2x sebelum salam), Tilawah (1x ayat sajdah) | Bani Umayyah: Mu\'awiyah (pendiri), Umar bin Abdul Aziz (adil/hadis), Tariq bin Ziyad (Gibraltar), 5 Diwan.',
      exampleStep: 'Tulis kata kunci secara jelas agar mudah mendapat skor maksimal.',
    },
  ],
};

function enrichPaiDeck(deck: FlashcardDeck): FlashcardDeck {
  return {
    ...deck,
    subject: 'pai',
    essayGuide: PAI_ESSAY_GUIDES[deck.id] ?? DEFAULT_FINAL_PAI_ESSAY,
  };
}

export const PAI_FINAL_DECKS: FlashcardDeck[] = [deck7, deck8].map(enrichPaiDeck);
export const PAI_CHAPTER_DECKS: FlashcardDeck[] = [
  deck1,
  deck2,
  deck3,
  deck4,
  deck5,
  deck6,
].map(enrichPaiDeck);
export const PAI_DECKS: FlashcardDeck[] = [...PAI_FINAL_DECKS, ...PAI_CHAPTER_DECKS];

export const MTK_FINAL_DECKS: FlashcardDeck[] = [mtkFinal];
export const MTK_CHAPTER_DECKS: FlashcardDeck[] = [mtkBab1, mtkBab2, mtkBab3, mtkBab4];
export const MTK_DECKS: FlashcardDeck[] = [...MTK_FINAL_DECKS, ...MTK_CHAPTER_DECKS];

export const ALL_DECKS: FlashcardDeck[] = [...PAI_DECKS, ...MTK_DECKS];

export function getDecksBySubject(subject: SubjectId) {
  if (subject === 'mtk') {
    return { finalDecks: MTK_FINAL_DECKS, chapterDecks: MTK_CHAPTER_DECKS, all: MTK_DECKS };
  }
  return { finalDecks: PAI_FINAL_DECKS, chapterDecks: PAI_CHAPTER_DECKS, all: PAI_DECKS };
}

export const TOTAL_QUESTIONS = ALL_DECKS.reduce((sum, d) => sum + d.questions.length, 0);
