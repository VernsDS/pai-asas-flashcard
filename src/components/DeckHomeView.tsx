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
} from 'lucide-react';
import { AnswerRecord, FlashcardDeck } from '../types/flashcard';

interface DeckHomeViewProps {
  decks: FlashcardDeck[];
  progress: Record<string, Record<string, AnswerRecord>>;
  onOpenMaterial: (deckId: string) => void;
  onOpenQuiz: (deckId: string) => void;
  onResetAll: () => void;
}

const ACCENT_STYLES: Record<
  FlashcardDeck['accentColor'],
  { badge: string; bar: string; hoverBorder: string; dot: string }
> = {
  emerald: {
    badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
    bar: 'bg-emerald-500',
    hoverBorder: 'hover:border-emerald-500/40',
    dot: 'bg-emerald-400',
  },
  sky: {
    badge: 'bg-sky-500/10 text-sky-400 border-sky-500/25',
    bar: 'bg-sky-500',
    hoverBorder: 'hover:border-sky-500/40',
    dot: 'bg-sky-400',
  },
  amber: {
    badge: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
    bar: 'bg-amber-500',
    hoverBorder: 'hover:border-amber-500/40',
    dot: 'bg-amber-400',
  },
  violet: {
    badge: 'bg-violet-500/10 text-violet-400 border-violet-500/25',
    bar: 'bg-violet-500',
    hoverBorder: 'hover:border-violet-500/40',
    dot: 'bg-violet-400',
  },
  rose: {
    badge: 'bg-rose-500/10 text-rose-400 border-rose-500/25',
    bar: 'bg-rose-500',
    hoverBorder: 'hover:border-rose-500/40',
    dot: 'bg-rose-400',
  },
  teal: {
    badge: 'bg-teal-500/10 text-teal-400 border-teal-500/25',
    bar: 'bg-teal-500',
    hoverBorder: 'hover:border-teal-500/40',
    dot: 'bg-teal-400',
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

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      {/* Header Hero */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mb-10 flex flex-col gap-6 border-b border-zinc-800/80 pb-8 md:flex-row md:items-end md:justify-between"
      >
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Persiapan ASAS PAI Kelas 7 · CBT AzZahra
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Flashcard & Materi Buku PAI
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Pelajari breakdown materi asli Buku Kemendikbudristek (bisa dibaca atau diputar dengan suara), lalu latih 45 soal per deck meliputi PG, PGK, Benar/Salah, dan Essay dengan pembahasan instan.
          </p>
        </div>

        {/* Overall Stat Card */}
        <div className="flex flex-col gap-2 rounded-2xl border border-zinc-800 bg-zinc-950/90 p-4 sm:min-w-[260px]">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Progres Total</span>
            <span className="font-mono text-zinc-200">
              {totalAnswered}/{totalQuestions} soal
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-900">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${overallPercent}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="h-full rounded-full bg-emerald-500"
            />
          </div>
          <div className="mt-1 flex items-center justify-between text-xs">
            <span className="text-zinc-500">
              Akurasi:{' '}
              <strong className="font-mono text-zinc-200">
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
      <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          {
            step: '01',
            title: 'Materi Breakdown Buku',
            desc: 'Ringkasan resmi Bab 1-5, ayat Arab berharakat, tabel hafalan, dan audio player.',
          },
          {
            step: '02',
            title: '45 Soal per Flashcard',
            desc: '20 PG, 10 PGK, 10 Benar/Salah, dan 5 Essay selaras pola CBT AzZahra.',
          },
          {
            step: '03',
            title: 'Alasan + Cuplikan Materi',
            desc: 'Tiap jawaban langsung menampilkan status benar/salah, alasan, dan rujukan buku.',
          },
        ].map((item) => (
          <div
            key={item.step}
            className="flex items-start gap-3 rounded-xl border border-zinc-900 bg-zinc-950/70 p-3.5"
          >
            <span className="font-mono text-xs font-semibold text-zinc-500">{item.step}</span>
            <div>
              <p className="text-sm font-semibold text-zinc-200">{item.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Decks Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {decks.map((deck, idx) => {
          const style = ACCENT_STYLES[deck.accentColor];
          const deckProg = progress[deck.id] || {};
          const answeredCount = Object.keys(deckProg).length;
          const correctCount = Object.values(deckProg).filter((r) => r.isCorrect).length;
          const pct = Math.round((answeredCount / deck.questions.length) * 100);
          const isComplete = answeredCount === deck.questions.length;

          return (
            <motion.div
              key={deck.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className={`group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-950 p-5 transition-colors duration-200 ${style.hoverBorder}`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${style.badge}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                    {deck.code} · {deck.chapterLabel}
                  </span>
                  {isComplete ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Selesai
                    </span>
                  ) : (
                    <span className="font-mono text-xs text-zinc-500">
                      {deck.questions.length} soal
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold leading-snug text-white group-hover:text-zinc-100">
                  {deck.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{deck.subtitle}</p>

                {/* Question type chips */}
                <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-medium text-zinc-400">
                  <span className="rounded-md border border-zinc-800 bg-black px-2 py-0.5">20 PG</span>
                  <span className="rounded-md border border-zinc-800 bg-black px-2 py-0.5">10 PGK</span>
                  <span className="rounded-md border border-zinc-800 bg-black px-2 py-0.5">10 B/S</span>
                  <span className="rounded-md border border-zinc-800 bg-black px-2 py-0.5">5 Essay</span>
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
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${style.bar}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenMaterial(deck.id)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-3.5 py-2.5 text-xs font-semibold text-black transition hover:bg-zinc-200 active:scale-[0.98]"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Materi Dulu
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuiz(deck.id)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3.5 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800 active:scale-[0.98]"
                    title="Langsung mulai 45 soal"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Soal
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-zinc-900 pt-6 text-xs text-zinc-500 sm:flex-row">
        <div className="inline-flex items-center gap-2">
          <Layers className="h-3.5 w-3.5 text-zinc-400" />
          <span>
            Sumber materi: Buku Siswa PAI & Budi Pekerti SMP Kelas VII Kurikulum Merdeka (Kemendikbudristek).
          </span>
        </div>
        <div className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-zinc-400" />
          <span>Progres tersimpan otomatis di browser masing-masing.</span>
        </div>
      </div>
    </div>
  );
};
