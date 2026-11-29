import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  XCircle,
  Grid,
  Shuffle,
  RotateCcw,
  Award,
  Check,
  Info,
  X,
} from 'lucide-react';
import { AnswerRecord, FlashcardDeck, Question, QuestionType } from '../types/flashcard';

interface FlashcardQuizViewProps {
  deck: FlashcardDeck;
  deckProgress: Record<string, AnswerRecord>;
  onSaveAnswer: (record: AnswerRecord) => void;
  onResetDeck: () => void;
  onBackHome: () => void;
  onOpenMaterial: () => void;
}

const TYPE_LABELS: Record<QuestionType, string> = {
  pg: 'Pilihan Ganda',
  pgk: 'PG Kompleks',
  bs: 'Benar / Salah',
  essay: 'Essay',
};

const TYPE_BADGES: Record<QuestionType, string> = {
  pg: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  pgk: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  bs: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  essay: 'border-amber-300 bg-amber-300 text-black font-extrabold',
};

const DECK_BAR_COLORS: Record<FlashcardDeck['accentColor'], string> = {
  emerald: 'bg-emerald-400',
  sky: 'bg-sky-400',
  amber: 'bg-amber-400',
  violet: 'bg-violet-400',
  rose: 'bg-rose-400',
  teal: 'bg-teal-400',
};

export const FlashcardQuizView: React.FC<FlashcardQuizViewProps> = ({
  deck,
  deckProgress,
  onSaveAnswer,
  onResetDeck,
  onBackHome,
  onOpenMaterial,
}) => {
  const [filterType, setFilterType] = useState<'all' | QuestionType | 'wrong'>('all');
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showNavigator, setShowNavigator] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  // Per-question draft inputs (before locking answer)
  const [pgkSelection, setPgkSelection] = useState<number[]>([]);
  const [essayDraft, setEssayDraft] = useState('');
  const [essayChecked, setEssayChecked] = useState(false);
  const [matchedKw, setMatchedKw] = useState<string[]>([]);

  // Build active question list based on filter + optional shuffle
  const activeQuestions = useMemo(() => {
    let list = [...deck.questions];
    if (filterType === 'wrong') {
      list = list.filter((q) => {
        const rec = deckProgress[q.id];
        return rec && !rec.isCorrect;
      });
    } else if (filterType !== 'all') {
      list = list.filter((q) => q.type === filterType);
    }

    if (isShuffled) {
      let seed = shuffleSeed + 1337;
      for (let i = list.length - 1; i > 0; i--) {
        seed = (seed * 9301 + 49297) % 233280;
        const j = Math.floor((seed / 233280) * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    return list;
  }, [deck.questions, filterType, isShuffled, shuffleSeed, deckProgress]);

  const safeIndex = Math.min(currentIndex, Math.max(0, activeQuestions.length - 1));
  const currentQ: Question | undefined = activeQuestions[safeIndex];
  const currentRecord = currentQ ? deckProgress[currentQ.id] : undefined;

  useEffect(() => {
    if (!currentQ) return;
    if (currentRecord) {
      setPgkSelection(currentRecord.selectedIndices ?? []);
      setEssayDraft(currentRecord.essayText ?? '');
      setEssayChecked(currentQ.type === 'essay');
      setMatchedKw(currentRecord.matchedKeywords ?? []);
    } else {
      setPgkSelection([]);
      setEssayDraft('');
      setEssayChecked(false);
      setMatchedKw([]);
    }
  }, [currentQ?.id, currentRecord]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT') return;
      if (showSummary) return;

      if (e.key === 'ArrowRight' && safeIndex < activeQuestions.length - 1) {
        setCurrentIndex((prev) => Math.min(activeQuestions.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft' && safeIndex > 0) {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [safeIndex, activeQuestions.length, showSummary]);

  const answeredInDeck = Object.keys(deckProgress).length;
  const correctInDeck = Object.values(deckProgress).filter((r) => r.isCorrect).length;
  const wrongInDeck = answeredInDeck - correctInDeck;
  const score100 = Math.round((correctInDeck / deck.questions.length) * 100);

  const handleSelectPG = (idx: number) => {
    if (!currentQ || currentQ.type !== 'pg' || currentRecord) return;
    onSaveAnswer({
      questionId: currentQ.id,
      isCorrect: idx === currentQ.correctIndex,
      selectedIndex: idx,
    });
  };

  const handleTogglePGK = (idx: number) => {
    if (!currentQ || currentQ.type !== 'pgk' || currentRecord) return;
    setPgkSelection((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleSubmitPGK = () => {
    if (!currentQ || currentQ.type !== 'pgk' || currentRecord || pgkSelection.length === 0)
      return;
    const sortedPicked = [...pgkSelection].sort((a, b) => a - b);
    const sortedCorrect = [...currentQ.correctIndices].sort((a, b) => a - b);
    const isExact =
      sortedPicked.length === sortedCorrect.length &&
      sortedPicked.every((val, i) => val === sortedCorrect[i]);

    onSaveAnswer({
      questionId: currentQ.id,
      isCorrect: isExact,
      selectedIndices: sortedPicked,
    });
  };

  const handleSelectBS = (val: boolean) => {
    if (!currentQ || currentQ.type !== 'bs' || currentRecord) return;
    onSaveAnswer({
      questionId: currentQ.id,
      isCorrect: val === currentQ.correctAnswer,
      selectedBool: val,
    });
  };

  const handleCheckEssay = () => {
    if (!currentQ || currentQ.type !== 'essay') return;
    const normalized = essayDraft.toLowerCase();
    const hits = currentQ.keywords.filter((kw) => normalized.includes(kw.toLowerCase()));
    setMatchedKw(hits);
    setEssayChecked(true);
  };

  const handleGradeEssay = (isCorrect: boolean) => {
    if (!currentQ || currentQ.type !== 'essay') return;
    onSaveAnswer({
      questionId: currentQ.id,
      isCorrect,
      essayText: essayDraft,
      matchedKeywords: matchedKw,
    });
  };

  const handleNext = () => {
    if (safeIndex < activeQuestions.length - 1) {
      setCurrentIndex(safeIndex + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handlePrev = () => {
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
    }
  };

  const typeStats = (['pg', 'pgk', 'bs', 'essay'] as QuestionType[]).map((t) => {
    const qs = deck.questions.filter((q) => q.type === t);
    const done = qs.filter((q) => Boolean(deckProgress[q.id])).length;
    const ok = qs.filter((q) => deckProgress[q.id]?.isCorrect).length;
    return { type: t, total: qs.length, done, ok };
  });

  if (showSummary) {
    return (
      <div className="mx-auto max-w-3xl px-4 pb-20 pt-8 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.28 }}
          className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono text-xs text-zinc-400">
                HASIL LATIHAN · {deck.code}
              </p>
              <h1 className="text-xl font-extrabold text-white sm:text-2xl">{deck.title}</h1>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-zinc-800 bg-black p-4 text-center">
              <p className="text-xs text-zinc-500">Nilai (Skala 100)</p>
              <p className="mt-1 font-mono text-3xl font-extrabold text-white">{score100}</p>
            </div>
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-center">
              <p className="text-xs text-zinc-400">Benar</p>
              <p className="mt-1 font-mono text-3xl font-extrabold text-emerald-400">
                {correctInDeck}
              </p>
            </div>
            <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 text-center">
              <p className="text-xs text-zinc-400">Salah / Belum</p>
              <p className="mt-1 font-mono text-3xl font-extrabold text-rose-400">
                {deck.questions.length - correctInDeck}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Rincian per Tipe Soal
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {typeStats.map((st) => (
                <div
                  key={st.type}
                  className="rounded-xl border border-zinc-900 bg-black p-3"
                >
                  <p className="text-xs font-semibold text-zinc-300">{TYPE_LABELS[st.type]}</p>
                  <p className="mt-1 font-mono text-sm text-emerald-400">
                    {st.ok}/{st.total} benar
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {wrongInDeck > 0 && (
              <button
                type="button"
                onClick={() => {
                  setFilterType('wrong');
                  setCurrentIndex(0);
                  setShowSummary(false);
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-500 px-4 py-3 text-xs font-bold text-white transition hover:bg-rose-400"
              >
                Tinjau {wrongInDeck} Soal yang Salah
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                onResetDeck();
                setFilterType('all');
                setCurrentIndex(0);
                setShowSummary(false);
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-black transition hover:bg-zinc-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ulangi Deck Ini
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-800 sm:w-auto"
            >
              Kembali ke Daftar Deck
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-5 sm:px-6">
      {/* Top Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-900 pb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Deck
          </button>
          <button
            type="button"
            onClick={onOpenMaterial}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
          >
            <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
            Materi
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setIsShuffled((prev) => !prev);
              setShuffleSeed((s) => s + 1);
              setCurrentIndex(0);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              isShuffled
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white'
            }`}
            title="Acak urutan soal"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Acak
          </button>

          <button
            type="button"
            onClick={() => setShowNavigator((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
          >
            <Grid className="h-3.5 w-3.5" />
            Nomor ({answeredInDeck}/{deck.questions.length})
          </button>

          <button
            type="button"
            onClick={() => setShowSummary(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800"
          >
            Nilai
          </button>
        </div>
      </div>

      {/* Deck title + Filter pills */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            {deck.code} · {deck.chapterLabel}
          </p>
          <h1 className="text-lg font-bold text-white">{deck.title}</h1>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: `Semua (${deck.questions.length})` },
              { id: 'pg', label: 'PG' },
              { id: 'pgk', label: 'PGK' },
              { id: 'bs', label: 'B/S' },
              { id: 'essay', label: 'Essay' },
              ...(wrongInDeck > 0 ? [{ id: 'wrong', label: `Salah (${wrongInDeck})` }] : []),
            ] as { id: 'all' | QuestionType | 'wrong'; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilterType(tab.id);
                setCurrentIndex(0);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                filterType === tab.id
                  ? 'bg-white text-black'
                  : 'border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* CBT AzZahra Number Navigator Drawer */}
      <AnimatePresence>
        {showNavigator && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mb-5 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950"
          >
            <div className="p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-300">
                  Navigator Soal CBT ({activeQuestions.length} soal ditampilkan)
                </span>
                <button
                  type="button"
                  onClick={() => setShowNavigator(false)}
                  className="text-zinc-500 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-9 gap-1.5 sm:grid-cols-[repeat(15,minmax(0,1fr))]">
                {activeQuestions.map((q, i) => {
                  const rec = deckProgress[q.id];
                  const isActive = i === safeIndex;
                  let btnStyle =
                    'border-zinc-800 bg-black text-zinc-400 hover:border-zinc-600';
                  if (rec?.isCorrect) {
                    btnStyle = 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300';
                  } else if (rec && !rec.isCorrect) {
                    btnStyle = 'border-rose-500/40 bg-rose-500/15 text-rose-300';
                  }
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setCurrentIndex(i);
                        setShowNavigator(false);
                      }}
                      className={`h-8 rounded-lg border font-mono text-xs font-semibold transition ${btnStyle} ${
                        isActive ? 'ring-2 ring-white ring-offset-1 ring-offset-black' : ''
                      }`}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Bar with Deck Accent Color */}
      <div className="mb-5 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-900">
          <motion.div
            className={`h-full rounded-full ${DECK_BAR_COLORS[deck.accentColor]}`}
            animate={{
              width: `${
                activeQuestions.length > 0
                  ? ((safeIndex + 1) / activeQuestions.length) * 100
                  : 0
              }%`,
            }}
            transition={{ duration: 0.28 }}
          />
        </div>
        <span className="font-mono text-xs text-zinc-400">
          {activeQuestions.length > 0 ? `${safeIndex + 1} / ${activeQuestions.length}` : '0 / 0'}
        </span>
      </div>

      {/* Main Flashcard */}
      {!currentQ ? (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-10 text-center">
          <p className="text-sm text-zinc-400">Tidak ada soal pada filter ini.</p>
          <button
            type="button"
            onClick={() => setFilterType('all')}
            className="mt-4 rounded-xl bg-white px-4 py-2 text-xs font-bold text-black"
          >
            Tampilkan Semua Soal
          </button>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.22 }}
            className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950 p-5 sm:p-7"
          >
            <div
              className={`absolute inset-x-0 top-0 h-[2px] opacity-80 ${DECK_BAR_COLORS[deck.accentColor]}`}
            />

            {/* Card Header Metadata */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-zinc-400">
                  SOAL #{safeIndex + 1}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    TYPE_BADGES[currentQ.type]
                  }`}
                >
                  {TYPE_LABELS[currentQ.type]}
                </span>
                <span className="rounded-full border border-zinc-800 bg-black px-2.5 py-0.5 text-[11px] text-zinc-400">
                  {currentQ.topic}
                </span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">{currentQ.bookRef}</span>
            </div>

            {/* Question Prompt */}
            <h2 className="text-base font-semibold leading-relaxed text-white sm:text-lg">
              {currentQ.prompt}
            </h2>

            {/* Optional Arabic Box */}
            {currentQ.arabic && (
              <div className="mt-4 rounded-xl border border-zinc-800 bg-black px-4 py-3.5">
                <p className="arabic-text text-xl text-zinc-100 sm:text-2xl">
                  {currentQ.arabic}
                </p>
              </div>
            )}

            {/* ============ PG INTERACTION ============ */}
            {currentQ.type === 'pg' && (
              <div className="mt-6 space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isAnswered = Boolean(currentRecord);
                  const isPicked = currentRecord?.selectedIndex === idx;
                  const isRight = idx === currentQ.correctIndex;

                  let cardClass =
                    'border-zinc-800 bg-black text-zinc-200 hover:border-zinc-600 hover:bg-zinc-900/60';
                  if (isAnswered) {
                    if (isRight) {
                      cardClass =
                        'border-emerald-500/60 bg-emerald-500/10 text-emerald-200';
                    } else if (isPicked && !isRight) {
                      cardClass = 'border-rose-500/60 bg-rose-500/10 text-rose-200';
                    } else {
                      cardClass = 'border-zinc-900 bg-black/50 text-zinc-500';
                    }
                  }

                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      whileTap={!isAnswered ? { scale: 0.99 } : undefined}
                      onClick={() => handleSelectPG(idx)}
                      className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition ${cardClass}`}
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-xs font-bold">
                        {letter}
                      </span>
                      <span className="flex-1 leading-relaxed">{opt}</span>
                      {isAnswered && isRight && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      )}
                      {isAnswered && isPicked && !isRight && (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            )}

            {/* ============ PGK INTERACTION ============ */}
            {currentQ.type === 'pgk' && (
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between text-xs text-zinc-400">
                  <span>
                    Pilih <strong className="text-amber-300">{currentQ.selectCount} jawaban</strong>{' '}
                    yang tepat
                  </span>
                  <span className="font-mono">
                    Terpilih: {pgkSelection.length}/{currentQ.selectCount}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {currentQ.options.map((opt, idx) => {
                    const isAnswered = Boolean(currentRecord);
                    const isChecked = pgkSelection.includes(idx);
                    const isRight = currentQ.correctIndices.includes(idx);

                    let cardClass = isChecked
                      ? 'border-amber-400/60 bg-amber-500/10 text-white'
                      : 'border-zinc-800 bg-black text-zinc-200 hover:border-zinc-600';

                    if (isAnswered) {
                      if (isRight && isChecked) {
                        cardClass =
                          'border-emerald-500/60 bg-emerald-500/10 text-emerald-200';
                      } else if (isRight && !isChecked) {
                        cardClass =
                          'border-emerald-500/40 bg-emerald-500/5 text-emerald-300 border-dashed';
                      } else if (!isRight && isChecked) {
                        cardClass = 'border-rose-500/60 bg-rose-500/10 text-rose-200';
                      } else {
                        cardClass = 'border-zinc-900 bg-black/50 text-zinc-500';
                      }
                    }

                    return (
                      <motion.button
                        key={idx}
                        type="button"
                        disabled={isAnswered}
                        whileTap={!isAnswered ? { scale: 0.99 } : undefined}
                        onClick={() => handleTogglePGK(idx)}
                        className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition ${cardClass}`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                            isChecked
                              ? 'border-amber-400 bg-amber-400 text-black'
                              : 'border-zinc-700 bg-zinc-950'
                          }`}
                        >
                          {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </span>
                        <span className="flex-1 leading-relaxed">{opt}</span>
                        {isAnswered && isRight && (
                          <span className="shrink-0 text-[11px] font-semibold text-emerald-400">
                            {isChecked ? 'Benar' : 'Seharusnya dipilih'}
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {!currentRecord && (
                  <button
                    type="button"
                    disabled={pgkSelection.length === 0}
                    onClick={handleSubmitPGK}
                    className="mt-4 inline-flex items-center justify-center rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-black transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Cek Jawaban PGK
                  </button>
                )}
              </div>
            )}

            {/* ============ BENAR / SALAH INTERACTION ============ */}
            {currentQ.type === 'bs' && (
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { val: true, label: 'Benar' },
                  { val: false, label: 'Salah' },
                ].map((opt) => {
                  const isAnswered = Boolean(currentRecord);
                  const isPicked = currentRecord?.selectedBool === opt.val;
                  const isRight = currentQ.correctAnswer === opt.val;

                  let btnClass =
                    'border-zinc-800 bg-black text-zinc-200 hover:border-zinc-600 hover:bg-zinc-900/60';
                  if (isAnswered) {
                    if (isRight) {
                      btnClass =
                        'border-emerald-500/60 bg-emerald-500/10 text-emerald-200';
                    } else if (isPicked && !isRight) {
                      btnClass = 'border-rose-500/60 bg-rose-500/10 text-rose-200';
                    } else {
                      btnClass = 'border-zinc-900 bg-black/50 text-zinc-500';
                    }
                  }

                  return (
                    <motion.button
                      key={String(opt.val)}
                      type="button"
                      disabled={isAnswered}
                      whileTap={!isAnswered ? { scale: 0.98 } : undefined}
                      onClick={() => handleSelectBS(opt.val)}
                      className={`flex items-center justify-center gap-2 rounded-xl border py-4 text-sm font-bold transition ${btnClass}`}
                    >
                      {opt.label}
                      {isAnswered && isRight && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      )}
                      {isAnswered && isPicked && !isRight && (
                        <XCircle className="h-4 w-4 text-rose-400" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            )}

            {/* ============ ESSAY INTERACTION ============ */}
            {currentQ.type === 'essay' && (
              <div className="mt-6 space-y-4">
                <textarea
                  rows={4}
                  value={essayDraft}
                  onChange={(e) => setEssayDraft(e.target.value)}
                  disabled={Boolean(currentRecord)}
                  placeholder="Tulis jawabanmu di sini dengan bahasamu sendiri lalu tekan Periksa Jawaban..."
                  className="w-full rounded-xl border border-zinc-800 bg-black p-3.5 text-sm leading-relaxed text-zinc-100 placeholder-zinc-600 focus:border-emerald-500/50 focus:outline-none disabled:opacity-75"
                />

                {!essayChecked && !currentRecord && (
                  <button
                    type="button"
                    onClick={handleCheckEssay}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-xs font-bold text-black transition hover:bg-emerald-300"
                  >
                    Periksa Jawaban & Lihat Kunci
                  </button>
                )}

                {(essayChecked || currentRecord) && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3 rounded-xl border-2 border-amber-300 bg-amber-200 p-4 text-zinc-950"
                  >
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                        Kunci Jawaban Ideal (Khusus Essay)
                      </p>
                      <p className="mt-1.5 text-sm font-medium leading-relaxed text-zinc-950">
                        {currentQ.modelAnswer}
                      </p>
                    </div>

                    <div className="border-t border-amber-400/60 pt-3">
                      <p className="mb-2 text-xs font-semibold text-zinc-800">
                        Deteksi Kata Kunci di Jawabanmu ({matchedKw.length}/{currentQ.keywords.length}):
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {currentQ.keywords.map((kw) => {
                          const hit = matchedKw.includes(kw);
                          return (
                            <span
                              key={kw}
                              className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                                hit
                                  ? 'border-emerald-700 bg-emerald-700 text-white'
                                  : 'border-amber-400 bg-white/80 text-zinc-700'
                              }`}
                            >
                              {hit ? '✓ ' : ''}
                              {kw}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {!currentRecord && (
                      <div className="flex flex-wrap items-center gap-2 border-t border-amber-400/60 pt-3">
                        <span className="mr-auto text-xs font-semibold text-zinc-800">
                          Cocokkan dengan kunci di atas:
                        </span>
                        <button
                          type="button"
                          onClick={() => handleGradeEssay(true)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-bold text-emerald-300 transition hover:bg-zinc-800"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Jawaban Saya Sesuai
                        </button>
                        <button
                          type="button"
                          onClick={() => handleGradeEssay(false)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-700 bg-rose-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-rose-500"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Perlu Belajar Lagi
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            )}

            {/* ============ INSTANT FEEDBACK + ALASAN + MATERI BUKU ============ */}
            <AnimatePresence>
              {currentRecord && (
                <motion.div
                  initial={
                    currentRecord.isCorrect
                      ? { opacity: 0, scale: 0.97, y: 8 }
                      : { opacity: 0, x: -8 }
                  }
                  animate={
                    currentRecord.isCorrect
                      ? { opacity: 1, scale: 1, y: 0 }
                      : { opacity: 1, x: [0, -6, 6, -4, 4, 0] }
                  }
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.32 }}
                  className={`mt-6 rounded-xl border p-4 sm:p-5 ${
                    currentRecord.isCorrect
                      ? 'border-emerald-500/40 bg-emerald-500/[0.08]'
                      : 'border-rose-500/40 bg-rose-500/[0.08]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {currentRecord.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                        <span className="text-sm font-extrabold text-emerald-300">
                          Jawaban Benar
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5 text-rose-400" />
                        <span className="text-sm font-extrabold text-rose-300">
                          Jawaban Kurang Tepat
                        </span>
                      </>
                    )}
                  </div>

                  {/* Alasan / Pembahasan */}
                  <div className="mt-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                      Alasan & Pembahasan
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-100">
                      {currentQ.explanation}
                    </p>
                  </div>

                  {/* Cuplikan Materi Buku */}
                  <div className="mt-3.5 rounded-lg border border-zinc-800/80 bg-black/85 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                        <Info className="h-3.5 w-3.5" />
                        Ingat Materi Buku
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {currentQ.bookRef}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      {currentQ.materialNote}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer Prev / Next Controls */}
            <div className="mt-6 flex items-center justify-between border-t border-zinc-900 pt-4">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-black px-4 py-2.5 text-xs font-semibold text-zinc-300 transition hover:border-zinc-700 hover:text-white disabled:opacity-35"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Sebelumnya
              </button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-black transition hover:bg-zinc-200"
              >
                {safeIndex < activeQuestions.length - 1 ? (
                  <>
                    Soal Berikutnya
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    Lihat Hasil Akhir
                    <Award className="h-3.5 w-3.5" />
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};
