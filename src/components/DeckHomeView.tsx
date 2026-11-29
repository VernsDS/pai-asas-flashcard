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
  ArrowLeft,
  Calculator,
} from 'lucide-react';
import { AnswerRecord, FlashcardDeck, SubjectId } from '../types/flashcard';
import { getDecksBySubject } from '../data';

interface DeckHomeViewProps {
  subject: SubjectId;
  progress: Record<string, Record<string, AnswerRecord>>;
  onSwitchSubject: (subject: SubjectId) => void;
  onBackToSubjects: () => void;
  onOpenMaterial: (deckId: string) => void;
  onOpenQuiz: (deckId: string) => void;
  onResetSubject: (deckIds: string[]) => void;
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
  subject,
  progress,
  onSwitchSubject,
  onBackToSubjects,
  onOpenMaterial,
  onOpenQuiz,
  onResetSubject,
}) => {
  const { finalDecks, chapterDecks, all: decks } = getDecksBySubject(subject);
  const isMtk = subject === 'mtk';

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

          <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-medium">
            <span className="rounded-md border border-sky-500/20 bg-sky-500/10 px-2 py-0.5 text-sky-300">
              20 PG
            </span>
            <span className="rounded-md border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-amber-300">
              10 PGK
            </span>
            <span className="rounded-md border border-violet-500/20 bg-violet-500/10 px-2 py-0.5 text-violet-300">
              10 B/S
            </span>
            <span className="rounded-md border border-amber-300/50 bg-amber-300 px-2 py-0.5 font-bold text-black">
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
                isFinal ? style.primaryBtn : 'bg-white text-black hover:bg-zinc-200'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Materi & Essay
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
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className={`ambient-orb-1 absolute -left-24 -top-24 h-80 w-80 rounded-full blur-[110px] ${
            isMtk ? 'bg-sky-500/15' : 'bg-emerald-500/15'
          }`}
        />
        <div className="ambient-orb-2 absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-amber-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-7 sm:px-6 lg:px-8">
        {/* Top Bar: Back + Subject Switcher + made by rafa. */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="mb-7 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onBackToSubjects}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-zinc-700 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Menu Mapel
            </button>

            <div className="inline-flex rounded-full border border-zinc-800 bg-zinc-950 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => onSwitchSubject('pai')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold transition ${
                  !isMtk ? 'bg-emerald-400 text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <BookOpen className="h-3 w-3" />
                PAI
              </button>
              <button
                type="button"
                onClick={() => onSwitchSubject('mtk')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold transition ${
                  isMtk ? 'bg-sky-400 text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Calculator className="h-3 w-3" />
                MTK
              </button>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold text-amber-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span className="font-mono">made by rafa.</span>
          </div>
        </motion.div>

        {/* Header Hero */}
        <motion.div
          key={subject}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-9 flex flex-col gap-6 border-b border-zinc-800/80 pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {isMtk ? (
                <>
                  Flashcard & Materi <span className="text-sky-400">Matematika</span>
                </>
              ) : (
                <>
                  Flashcard & Materi <span className="text-emerald-400">PAI ASAS</span>
                </>
              )}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {isMtk
                ? 'Latihan lengkap Bab 1-4 (Bilangan Bulat, Aljabar, PLSV/PtLSV, Perbandingan & Skala) dengan paket FINAL yang difokuskan pada Bab 3 PLSV dan Bab 4 Perbandingan.'
                : 'Pelajari breakdown materi asli Buku Kemendikbudristek (Bab 1-5), panel khusus Materi Essay berwarna terang, lalu latih 45 soal per deck dengan pembahasan instan.'}
            </p>
          </div>

          {/* Stat Card */}
          <div className="flex flex-col gap-2 rounded-2xl border border-zinc-800 bg-zinc-950/90 p-4 backdrop-blur-sm sm:min-w-[270px]">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Progres {isMtk ? 'MTK' : 'PAI'} ({decks.length} Deck)</span>
              <span className="font-mono text-zinc-200">
                {totalAnswered}/{totalQuestions} soal
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-900">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${overallPercent}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className={`h-full rounded-full ${isMtk ? 'bg-sky-400' : 'bg-emerald-400'}`}
              />
            </div>
            <div className="mt-1 flex items-center justify-between text-xs">
              <span className="text-zinc-500">
                Akurasi:{' '}
                <strong className={`font-mono ${isMtk ? 'text-sky-300' : 'text-emerald-300'}`}>
                  {totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0}%
                </strong>
              </span>
              {totalAnswered > 0 && (
                <button
                  type="button"
                  onClick={() => onResetSubject(decks.map((d) => d.id))}
                  className="inline-flex items-center gap-1 text-zinc-500 transition hover:text-rose-400"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset {isMtk ? 'MTK' : 'PAI'}
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* SECTION 1: PAKET FINAL */}
        <div className="mb-11">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                <Flame className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                  {isMtk
                    ? 'Paket FINAL ASAS MTK (Fokus Bab 3 PLSV & Bab 4 Perbandingan)'
                    : 'Paket FINAL ASAS PAI (2 Versi Latihan)'}
                </h2>
                <p className="text-xs text-zinc-400">
                  {isMtk
                    ? 'Latihan terpadu Bab 1-4 dengan porsi utama pada Bab 3 (PLSV/PtLSV) dan Bab 4 (Perbandingan Senilai, Berbalik Nilai & Skala).'
                    : 'Pilih Versi Data Real PDF (bobot asli kisi-kisi) atau Versi Pendalaman Bab 3 & 4 (tetap mencakup Bab 1-5).'}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
              <Target className="h-3 w-3" />
              Prioritas Utama
            </span>
          </div>

          <div
            className={`grid grid-cols-1 gap-4 ${
              finalDecks.length > 1 ? 'md:grid-cols-2' : 'md:grid-cols-1'
            }`}
          >
            {finalDecks.map((deck, idx) => renderDeckCard(deck, idx, true))}
          </div>
        </div>

        {/* SECTION 2: DECK PER BAB */}
        <div>
          <div className="mb-4 flex items-center gap-2.5">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-xl border ${
                isMtk
                  ? 'border-sky-500/30 bg-sky-500/10 text-sky-400'
                  : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
              }`}
            >
              <Layers className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                {isMtk
                  ? 'Latihan Per Bab Matematika (Bab 1-4)'
                  : 'Latihan Per Bab & Simulasi Campuran PAI (Bab 1-5)'}
              </h2>
              <p className="text-xs text-zinc-400">
                Setiap deck dilengkapi panel khusus Materi Essay berwarna terang di halaman Materi.
              </p>
            </div>
          </div>

          <div
            className={`grid grid-cols-1 gap-4 md:grid-cols-2 ${
              isMtk ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
            }`}
          >
            {chapterDecks.map((deck, idx) => renderDeckCard(deck, idx + 2, false))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-zinc-900 pt-6 text-xs text-zinc-500 sm:flex-row">
          <div className="inline-flex items-center gap-2">
            <Layers className="h-3.5 w-3.5 text-zinc-400" />
            <span>
              {isMtk
                ? 'Kurikulum Merdeka Matematika SMP Kelas VII (Bab 1-4).'
                : 'Buku Siswa PAI & Budi Pekerti SMP Kelas VII Kurikulum Merdeka (Kemendikbudristek).'}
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
