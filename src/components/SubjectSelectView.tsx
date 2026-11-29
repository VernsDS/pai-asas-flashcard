import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Calculator,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Highlighter,
} from 'lucide-react';
import { AnswerRecord, SubjectId } from '../types/flashcard';
import { PAI_DECKS, MTK_DECKS } from '../data';

interface SubjectSelectViewProps {
  progress: Record<string, Record<string, AnswerRecord>>;
  onSelectSubject: (subject: SubjectId) => void;
}

export const SubjectSelectView: React.FC<SubjectSelectViewProps> = ({
  progress,
  onSelectSubject,
}) => {
  const countStats = (decks: typeof PAI_DECKS) => {
    const total = decks.reduce((s, d) => s + d.questions.length, 0);
    const answered = decks.reduce((s, d) => s + Object.keys(progress[d.id] || {}).length, 0);
    const correct = decks.reduce(
      (s, d) => s + Object.values(progress[d.id] || {}).filter((r) => r.isCorrect).length,
      0
    );
    return {
      deckCount: decks.length,
      total,
      answered,
      correct,
      pct: total > 0 ? Math.round((answered / total) * 100) : 0,
    };
  };

  const paiStats = countStats(PAI_DECKS);
  const mtkStats = countStats(MTK_DECKS);

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-black bg-grid-dark">
      {/* Subtle Ambient Animated Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="ambient-orb-1 absolute -left-24 -top-24 h-96 w-96 rounded-full bg-emerald-500/15 blur-[120px]" />
        <div className="ambient-orb-2 absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-sky-500/15 blur-[120px]" />
        <div className="ambient-orb-1 absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-amber-400/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        {/* Top Bar with made by rafa. watermark */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/90 px-3.5 py-1.5 text-xs font-semibold text-zinc-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            ASAS Kelas 7 · CBT AzZahra
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-amber-200 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span className="font-mono">made by rafa.</span>
          </div>
        </motion.div>

        {/* Main Hero */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-10 max-w-2xl"
        >
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Pilih Mata Pelajaran{' '}
            <span className="text-emerald-400">ASAS</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Setiap mapel punya breakdown materi lengkap, panel khusus <strong className="text-amber-300">Materi Essay</strong> berwarna terang, serta latihan 45 soal per deck (PG, PGK, Benar/Salah, Essay) dengan pembahasan instan.
          </p>
        </motion.div>

        {/* Two Subject Choice Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* PAI Card */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.28, delay: 0.05 }}
            onClick={() => onSelectSubject('pai')}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-emerald-500/30 bg-zinc-950/90 p-6 text-left backdrop-blur-sm transition hover:border-emerald-400/70 hover:shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)] sm:p-7"
          >
            <div className="absolute inset-x-0 top-0 h-[3px] bg-emerald-400/80" />

            <div>
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-300">
                  <BookOpen className="h-6 w-6" />
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                  {paiStats.deckCount} Deck · {paiStats.total} Soal
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-white">
                PAI & Budi Pekerti
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Bab 1-5 lengkap dari Buku Kemendikbudristek (Al-Qur&apos;an & Hadis, Asmaul Husna, Salat & Zikir, 3 Macam Sujud, Bani Umayyah) + 2 Paket FINAL ASAS.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-medium">
                <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300">
                  FINAL Data Real PDF
                </span>
                <span className="rounded-md border border-zinc-800 bg-black px-2.5 py-0.5 text-zinc-300">
                  Ayat Arab + Audio ID
                </span>
                <span className="rounded-md border border-amber-400/30 bg-amber-400/15 px-2.5 py-0.5 text-amber-200">
                  Materi Khusus Essay
                </span>
              </div>
            </div>

            <div className="mt-6 border-t border-zinc-900 pt-4">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-zinc-400">
                  Progres: {paiStats.answered}/{paiStats.total} soal
                </span>
                <span className="font-mono text-emerald-300">{paiStats.pct}%</span>
              </div>
              <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-zinc-900">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                  style={{ width: `${paiStats.pct}%` }}
                />
              </div>
              <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-sm font-bold text-black transition group-hover:bg-emerald-300">
                Masuk ke Deck PAI
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </motion.button>

          {/* MTK Card */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.28, delay: 0.12 }}
            onClick={() => onSelectSubject('mtk')}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-sky-500/30 bg-zinc-950/90 p-6 text-left backdrop-blur-sm transition hover:border-sky-400/70 hover:shadow-[0_0_40px_-10px_rgba(56,189,248,0.5)] sm:p-7"
          >
            <div className="absolute inset-x-0 top-0 h-[3px] bg-sky-400/80" />

            <div>
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-500/30 bg-sky-500/15 text-sky-300">
                  <Calculator className="h-6 w-6" />
                </div>
                <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-semibold text-sky-300">
                  {mtkStats.deckCount} Deck · {mtkStats.total} Soal
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-white">
                Matematika (MTK)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Bab 1-4 lengkap (Bilangan Bulat, Aljabar, PLSV/PtLSV, Perbandingan & Skala) dengan paket FINAL difokuskan pada <strong className="text-sky-300">Bab 3 PLSV & Bab 4 Perbandingan</strong>.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-medium">
                <span className="rounded-md border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 text-sky-300">
                  Fokus Bab 3 PLSV & Bab 4
                </span>
                <span className="rounded-md border border-zinc-800 bg-black px-2.5 py-0.5 text-zinc-300">
                  Langkah Hitung Lengkap
                </span>
                <span className="rounded-md border border-amber-400/30 bg-amber-400/15 px-2.5 py-0.5 text-amber-200">
                  Materi Khusus Essay
                </span>
              </div>
            </div>

            <div className="mt-6 border-t border-zinc-900 pt-4">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-zinc-400">
                  Progres: {mtkStats.answered}/{mtkStats.total} soal
                </span>
                <span className="font-mono text-sky-300">{mtkStats.pct}%</span>
              </div>
              <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-zinc-900">
                <div
                  className="h-full rounded-full bg-sky-400 transition-all duration-300"
                  style={{ width: `${mtkStats.pct}%` }}
                />
              </div>
              <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-3 text-sm font-bold text-black transition group-hover:bg-sky-300">
                Masuk ke Deck MTK
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </motion.button>
        </div>

        {/* Highlight Info Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.18 }}
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          <div className="flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-400/10 p-4">
            <Highlighter className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
            <div>
              <p className="text-sm font-bold text-amber-200">Panel Khusus Materi Essay Berwarna Terang</p>
              <p className="mt-0.5 text-xs leading-relaxed text-amber-100/80">
                Setiap deck dilengkapi kotak khusus Materi Essay berwarna cerah berisi rumus, pola langkah, dan kata kunci wajib hafal.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <p className="text-sm font-bold text-zinc-100">Progres Tersimpan Terpisah per Browser</p>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                Cocok dibagikan ke teman sekelas: tiap orang punya progres dan nilai latihan sendiri di perangkat masing-masing.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer Watermark */}
      <div className="relative z-10 border-t border-zinc-900 py-5 text-center font-mono text-xs text-zinc-500">
        made by rafa. · ASAS PAI & Matematika Kelas 7
      </div>
    </div>
  );
};
