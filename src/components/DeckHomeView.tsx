import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Layers,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Play,
  Flame,
  Target,
} from 'lucide-react';
import { AnswerRecord, FlashcardDeck } from '../types/flashcard';
import { FINAL_DECKS, CHAPTER_DECKS } from '../data';

interface DeckHomeViewProps {
  decks: FlashcardDeck[];
  progress: Record<string, Record<string, AnswerRecord>>;
  onOpenMaterial: (deckId: string) => void;
  onOpenQuiz: (deckId: string) => void;
  onResetAll: () => void;
}

const ACCENT_STYLES: Record<
  FlashcardDeck['accentColor'],
  {
    badge: string;
    bar: string;
    hoverBorder: string;
    dot: string;
    topLine: string;
    glow: string;
    primaryBtn: string;
  }
> = {
  emerald: {
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    bar: 'bg-emerald-400',
    hoverBorder: 'hover:border-emerald-500/50',
    dot: 'bg-emerald-400',
    topLine: 'bg-emerald-500/70',
    glow: 'group-hover:shadow-[0_0_32px_-10px_rgba(16,185,129,0.45)]',
    primaryBtn: 'bg-emerald-400 text-black hover:bg-emerald-300',
  },
  sky: {
    badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    bar: 'bg-sky-400',
    hoverBorder: 'hover:border-sky-500/50',
    dot: 'bg-sky-400',
    topLine: 'bg-sky-500/70',
    glow: 'group-hover:shadow-[0_0_32px_-10px_rgba(56,189,248,0.45)]',
    primaryBtn: 'bg-sky-400 text-black hover:bg-sky-300',
  },
  amber: {
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    bar: 'bg-amber-400',
    hoverBorder: 'hover:border-amber-500/50',
    dot: 'bg-amber-400',
    topLine: 'bg-amber-500/70',
    glow: 'group-hover:shadow-[0_0_32px_-10px_rgba(251,191,36,0.45)]',
    primaryBtn: 'bg-amber-400 text-black hover:bg-amber-300',
  },
  violet: {
    badge: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    bar: 'bg-violet-400',
    hoverBorder: 'hover:border-violet-500/50',
    dot: 'bg-violet-400',
    topLine: 'bg-violet-500/70',
    glow: 'group-hover:shadow-[0_0_32px_-10px_rgba(167,139,250,0.45)]',
    primaryBtn: 'bg-violet-400 text-black hover:bg-violet-300',
  },
  rose: {
    badge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    bar: 'bg-rose-400',
    hoverBorder: 'hover:border-rose-500/50',
    dot: 'bg-rose-400',
    topLine: 'bg-rose-500/70',
    glow: 'group-hover:shadow-[0_0_32px_-10px_rgba(251,113,133,0.45)]',
    primaryBtn: 'bg-rose-400 text-black hover:bg-rose-300',
  },
  teal: {
    badge: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
    bar: 'bg-teal-400',
    hoverBorder: 'hover:border-teal-500/50',
    dot: 'bg-teal-400',
    topLine: 'bg-teal-500/70',
    glow: 'group-hover:shadow-[0_0_32px_-10px_rgba(45,212,191,0.45)]',
    primaryBtn: 'bg-teal-400 text-black hover:bg-teal-300',
  },
};

export const DeckHomeView: React.FC<DeckHomeViewProps> = ({
  decks,
  progress,
  onOpenMaterial,
  onOpenQuiz,
  onResetAll,
}) => {
  const totalQuestions = decks.reduce((acc, d) => acc + d.questions.length, 0);
  const totalAnswered = decks.reduce((acc, d) => {
    const deckProg = progress[d.id] || {};
    return acc + Object.keys(deckProg).length;
  }, 0);
  const totalCorrect = decks.reduce((acc, d) => {
    const deckProg = progress[d.id] || {};
    return acc + Object.values(deckProg).filter((r) => r.isCorrect).length;
  }, 0);

  const overallPercent =
    totalQuestions > 0 ? Math.round((totalAnswered / totalQuestions) * 100) : 0;

  const renderDeckCard = (deck: FlashcardDeck, idx: number, isFinal: boolean) => {
    const style = ACCENT_STYLES[deck.accentColor];
    const deckProg = progress[deck.id] || {};
    const answeredCount = Object.keys(deckProg).length;
    const correctCount = Object.values(deckProg).filter((r) => r.isCorrect).length;
    const pct = Math.round((answeredCount / deck.questions.length) * 100);
    const isComplete = answeredCount === deck.questions.length;

    return (
      <motion.div
        key={deck.id}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.28, delay: idx * 0.045 }}
        className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-zinc-950/90 p-5 backdrop-blur-sm transition-all duration-200 ${
          isFinal ? 'border-zinc-700/80' : 'border-zinc-800/90'
        } ${style.hoverBorder} ${style.glow}`}
      >
        {/* Colored top accent line */}
        <div
          className={`absolute inset-x-0 top-0 h-[2px] opacity-75 transition-opacity group-hover:opacity-100 ${style.topLine}`}
        />

        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${style.badge}`}
            >
              <span className={`h-1.5 w-1.5 animate-pulse rounded-full ${style.dot}`} />
              {deck.code} · {deck.chapterLabel}
            </span>
            {isComplete ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Selesai
              </span>
            ) : (
              <span className="font-mono text-xs text-zinc-400">
                {deck.questions.length} soal
              </span>
            )}
          </div>

          <h2 className="text-lg font-bold leading-snug text-white">{deck.title}</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{deck.subtitle}</p>

          {/* Question type chips */}
          <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-medium text-zinc-300">
            <span className="rounded-md border border-sky-500/20 bg-sky-500/10 px-2 py-0.5 text-sky-300">
              20 PG
            </span>
            <span className="rounded-md border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-amber-300">
              10 PGK
            </span>
            <span className="rounded-md border border-violet-500/20 bg-violet-500/10 px-2 py-0.5 text-violet-300">
              10 B/S
            </span>
            <span className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
              5 Essay
            </span>
          </div>
        </div>

        <div className="mt-5 border-t border-zinc-900 pt-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="text-zinc-500">
              {answeredCount > 0
                ? `${answeredCount}/${deck.questions.length} dijawab · ${correctCount} benar`
                : 'Belum dikerjakan'}
            </span>
            <span className="font-mono text-zinc-400">{pct}%</span>
          </div>
          <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-zinc-900">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className={`h-full rounded-full ${style.bar}`}
            />
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenMaterial(deck.id)}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                isFinal
                  ? style.primaryBtn
                  : 'bg-white text-black hover:bg-zinc-200'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Materi Dulu
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenQuiz(deck.id)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/90 px-3.5 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
              title="Langsung mulai 45 soal"
            >
              <Play className="h-3.5 w-3.5" />
              Soal
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="relative overflow-hidden">
      {/* Subtle Ambient Animated Glows (keeps BG pure black while adding life) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="ambient-orb-1 absolute -left-24 -top-24 h-80 w-80 rounded-full bg-emerald-500/15 blur-[110px]" />
        <div className="ambient-orb-2 absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-sky-500/12 blur-[120px]" />
        <div className="ambient-orb-1 absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-amber-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        {/* Top Watermark Bar */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6 flex flex-wrap items-center justify-between gap-2"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            ASAS PAI Kelas 7 · CBT AzZahra
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/90 px-3.5 py-1 text-xs font-medium tracking-wide text-zinc-300 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span className="font-mono text-zinc-200">made by rafa.</span>
          </div>
        </motion.div>

        {/* Header Hero */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-9 flex flex-col gap-6 border-b border-zinc-800/80 pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Flashcard & Materi Buku{' '}
              <span className="text-emerald-400">PAI ASAS</span>
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Pelajari breakdown materi asli Buku Kemendikbudristek (bisa dibaca atau diputar dengan suara), lalu latih 45 soal per deck meliputi PG, PGK, Benar/Salah, dan Essay dengan pembahasan instan.
            </p>
          </div>

          {/* Overall Stat Card */}
          <div className="flex flex-col gap-2 rounded-2xl border border-zinc-800 bg-zinc-950/90 p-4 backdrop-blur-sm sm:min-w-[270px]">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Progres Total (8 Deck)</span>
              <span className="font-mono text-zinc-200">
                {totalAnswered}/{totalQuestions} soal
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-900">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${overallPercent}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="h-full rounded-full bg-emerald-400"
              />
            </div>
            <div className="mt-1 flex items-center justify-between text-xs">
              <span className="text-zinc-500">
                Akurasi:{' '}
                <strong className="font-mono text-emerald-300">
                  {totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0}%
                </strong>
              </span>
              {totalAnswered > 0 && (
                <button
                  type="button"
                  onClick={onResetAll}
                  className="inline-flex items-center gap-1 text-zinc-500 transition hover:text-rose-400"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Flow Strip */}
        <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              step: '01',
              color: 'text-emerald-400 border-emerald-500/20',
              title: 'Materi Breakdown Buku',
              desc: 'Ringkasan resmi Bab 1-5, ayat Arab berharakat, tabel hafalan, dan audio player.',
            },
            {
              step: '02',
              color: 'text-sky-400 border-sky-500/20',
              title: '45 Soal per Flashcard',
              desc: '20 PG, 10 PGK, 10 Benar/Salah, dan 5 Essay selaras pola CBT AzZahra.',
            },
            {
              step: '03',
              color: 'text-amber-400 border-amber-500/20',
              title: 'Alasan + Cuplikan Materi',
              desc: 'Tiap jawaban langsung menampilkan status benar/salah, alasan, dan rujukan buku.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className={`flex items-start gap-3 rounded-xl border bg-zinc-950/75 p-3.5 backdrop-blur-sm ${item.color}`}
            >
              <span className="font-mono text-xs font-bold">{item.step}</span>
              <div>
                <p className="text-sm font-semibold text-zinc-100">{item.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* SECTION 1: PAKET FINAL ASAS (2 VERSI) */}
        <div className="mb-11">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                <Flame className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                  Paket FINAL ASAS (2 Versi Prediksi)
                </h2>
                <p className="text-xs text-zinc-400">
                  Pilih Versi Data Real PDF (bobot asli kisi-kisi) atau Versi Fokus Bab 3 & 4 (sesuai info guru).
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
              <Target className="h-3 w-3" />
              Prioritas Utama
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {FINAL_DECKS.map((deck, idx) => renderDeckCard(deck, idx, true))}
          </div>
        </div>

        {/* SECTION 2: DECK MATERI PER BAB & SIMULASI */}
        <div>
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
              <Layers className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                Latihan Per Bab & Simulasi Campuran (Bab 1-5)
              </h2>
              <p className="text-xs text-zinc-400">
                Pelajari tuntas satu per satu bab dari buku resmi Kemendikbudristek sebelum masuk paket FINAL.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CHAPTER_DECKS.map((deck, idx) => renderDeckCard(deck, idx + 2, false))}
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-zinc-900 pt-6 text-xs text-zinc-500 sm:flex-row">
          <div className="inline-flex items-center gap-2">
            <Layers className="h-3.5 w-3.5 text-zinc-400" />
            <span>
              Sumber materi: Buku Siswa PAI & Budi Pekerti SMP Kelas VII Kurikulum Merdeka (Kemendikbudristek).
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 font-mono text-zinc-400">
            <span>made by rafa.</span>
            <span>·</span>
            <span>Progres tersimpan di browser</span>
          </div>
        </div>
      </div>
    </div>
  );
};
