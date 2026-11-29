# Flashcard ASAS PAI Kelas 7 (CBT AzZahra Edition)

> made by rafa.

Web latihan flashcard ASAS Pendidikan Agama Islam dan Budi Pekerti Kelas 7 Semester Ganjil berbasis **Buku Siswa Resmi Kemendikbudristek Kurikulum Merdeka** (Bab 1 sampai Bab 5) dan diselaraskan dengan pola soal **CBT AzZahra**.

## Isi Proyek (8 Deck · 360 Soal)
- **2 Paket FINAL ASAS (Prioritas Utama)**:
  1. `FINAL A` - **Versi Data Real PDF (Bab 1-5)** (45 soal): bobot real mengikuti PDF kisi-kisi CBT AzZahra (Bab 1 ~40%, Bab 4 ~24%, Bab 3 ~13%, Bab 2 ~11%, Bab 5 ~11%).
  2. `FINAL B` - **Versi Fokus Bab 3 & 4 (Bab 1-5)** (45 soal): tetap lengkap Bab 1-5 dengan fokus mendalam ~62% di Bab 3 (Salat & Zikir) dan Bab 4 (Sujud Syukur, Sahwi, Tilawah).
- **6 Deck Latihan Per Bab & Simulasi Campuran**:
  3. `DECK 01` - Bab 1: Al-Qur'an dan Sunah sebagai Pedoman Hidup (45 soal)
  4. `DECK 02` - Bab 2: Meneladan Nama dan Sifat Allah / Al-Asma' al-Husna (45 soal)
  5. `DECK 03` - Bab 3: Menghadirkan Salat dan Zikir dalam Kehidupan (45 soal)
  6. `DECK 04` - Bab 4: Sujud Syukur, Sujud Sahwi, dan Sujud Tilawah (45 soal)
  7. `DECK 05` - Bab 5: Damaskus: Pusat Peradaban Bani Umayyah 661-750 M (45 soal)
  8. `DECK 06` - Simulasi Full ASAS CBT AzZahra Campuran Bab 1-5 (45 soal)

- **Komposisi Tiap Deck (45 soal)**: 20 Pilihan Ganda (PG), 10 Pilihan Ganda Kompleks (PGK), 10 Benar/Salah, dan 5 Essay.
- **Alur Belajar**: Breakdown Materi Buku Asli (ayat Arab berharakat, tabel ringkasan, Audio Reader suara Bahasa Indonesia) -> Flashcard 45 Soal -> Feedback instan (Benar/Salah + Alasan + Cuplikan Materi Buku).

## Cara Deploy ke Vercel (Tinggal Host)

### Opsi 1: Via GitHub + Vercel Dashboard (Direkomendasikan)
1. Ekstrak file `.zip` ini, lalu push folder proyek ke repository GitHub baru.
2. Buka [vercel.com](https://vercel.com) -> **Add New Project** -> pilih repo tersebut.
3. Framework otomatis terdeteksi sebagai **Vite** (`npm run build`, output `dist`). Klik **Deploy**.

### Opsi 2: Via Vercel CLI
```bash
npm install
npx vercel --prod
```

## Jalankan di Lokal
```bash
npm install
npm run dev
```
