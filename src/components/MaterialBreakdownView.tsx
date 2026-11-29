import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Volume2,
  Square,
  Pause,
  Play,
  BookmarkCheck,
  Highlighter,
} from 'lucide-react';
import { FlashcardDeck } from '../types/flashcard';

interface MaterialBreakdownViewProps {
  deck: FlashcardDeck;
  onBack: () => void;
  onStartQuiz: () => void;
}

export const MaterialBreakdownView: React.FC<MaterialBreakdownViewProps> = ({
  deck,
  onBack,
  onStartQuiz,
}) => {
  const [openIds, setOpenIds] = useState<string[]>(deck.materials.map((m) => m.id));
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(1);
  const [speechSupported] = useState<boolean>(
    typeof window !== 'undefined' && 'speechSynthesis' in window
  );

  useEffect(() => {
    setOpenIds(deck.materials.map((m) => m.id));
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [deck]);

  const toggleSection = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildNarrationText = () => {
    const parts: string[] = [`Materi ${deck.chapterLabel}. ${deck.title}.`];
    deck.materials.forEach((sec) => {
      parts.push(`${sec.title}. ${sec.summary}`);
      sec.points.forEach((pt) => parts.push(pt));
    });
    if (deck.essayGuide) {
      parts.push(`${deck.essayGuide.title}. ${deck.essayGuide.intro}`);
      deck.essayGuide.items.forEach((it) => {
        parts.push(`${it.label}. ${it.formulaOrCore}. ${it.exampleStep}`);
      });
    }
    return parts.join(' ');
  };

  const handlePlayAudio = () => {
    if (!speechSupported) return;
    const synth = window.speechSynthesis;

    if (isSpeaking && isPaused) {
      synth.resume();
      setIsPaused(false);
      return;
    }

    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(buildNarrationText());
    utterance.lang = 'id-ID';
    utterance.rate = speechRate;

    const voices = synth.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().includes('id'));
    if (idVoice) {
      utterance.voice = idVoice;
    }

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    synth.speak(utterance);
    setIsSpeaking(true);
    setIsPaused(false);
  };

  const handlePauseAudio = () => {
    if (!speechSupported) return;
    window.speechSynthesis.pause();
    setIsPaused(true);
  };

  const handleStopAudio = () => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  const cycleRate = () => {
    const rates = [0.9, 1, 1.25];
    const next = rates[(rates.indexOf(speechRate) + 1) % rates.length];
    setSpeechRate(next);
    if (isSpeaking) {
      handleStopAudio();
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-6 sm:px-6">
      {/* Top Nav Bar */}
      <div className="sticky top-0 z-20 -mx-4 mb-6 border-b border-zinc-900 bg-black/85 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              handleStopAudio();
              onBack();
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Daftar Deck
          </button>

          <button
            type="button"
            onClick={() => {
              handleStopAudio();
              onStartQuiz();
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-1.5 text-xs font-bold text-black transition hover:bg-zinc-200 active:scale-[0.98]"
          >
            Lanjut ke {deck.questions.length} Soal
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-6 rounded-2xl border border-zinc-800 bg-zinc-950 p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-black px-3 py-0.5 text-xs font-semibold text-zinc-300">
            <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
            Tahap 1 · Breakdown Materi
          </span>
          <span className="font-mono text-xs text-zinc-500">{deck.code}</span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {deck.title}
        </h1>
        <p className="mt-1.5 text-sm text-zinc-400">{deck.bookSource}</p>

        {/* Audio Reader Bar */}
        {speechSupported && (
          <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-zinc-800/80 bg-black p-3">
            <div className="mr-auto flex items-center gap-2 text-xs text-zinc-300">
              <Volume2 className="h-4 w-4 text-emerald-400" />
              <span>
                {isSpeaking
                  ? isPaused
                    ? 'Audio materi dijeda'
                    : 'Sedang memutar rangkuman materi...'
                  : 'Putar ringkasan materi ini dengan suara (ID)'}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={cycleRate}
                className="rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-zinc-700"
                title="Kecepatan suara"
              >
                {speechRate}x
              </button>

              {!isSpeaking || isPaused ? (
                <button
                  type="button"
                  onClick={handlePlayAudio}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-bold text-black transition hover:bg-emerald-300"
                >
                  <Play className="h-3.5 w-3.5" />
                  {isPaused ? 'Lanjut' : 'Putar'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePauseAudio}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-700"
                >
                  <Pause className="h-3.5 w-3.5" />
                  Jeda
                </button>
              )}

              {isSpeaking && (
                <button
                  type="button"
                  onClick={handleStopAudio}
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-400 transition hover:text-rose-400"
                  title="Hentikan audio"
                >
                  <Square className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        )}
      </motion.div>

      {/* BRIGHT HIGH-CONTRAST SPECIAL ESSAY MATERIAL PANEL */}
      {deck.essayGuide && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32 }}
          className="mb-6 rounded-2xl border-2 border-amber-300 bg-amber-200 p-5 text-zinc-950 shadow-[0_0_35px_-10px_rgba(251,191,36,0.45)] sm:p-6"
        >
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
              <Highlighter className="h-3.5 w-3.5" />
              Khusus Essay · Penting
            </span>
          </div>
          <h2 className="text-lg font-extrabold tracking-tight text-zinc-950 sm:text-xl">
            {deck.essayGuide.title}
          </h2>
          <p className="mt-1 text-xs font-medium leading-relaxed text-zinc-800 sm:text-sm">
            {deck.essayGuide.intro}
          </p>

          <div className="mt-4 space-y-3">
            {deck.essayGuide.items.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-amber-400/70 bg-white/95 p-4 text-zinc-900 shadow-sm"
              >
                <p className="text-xs font-extrabold uppercase tracking-wide text-amber-800">
                  {item.label}
                </p>
                <p className="mt-1.5 font-mono text-xs font-bold leading-relaxed text-zinc-950 sm:text-sm">
                  {item.formulaOrCore}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-700">
                  {item.exampleStep}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Material Sections */}
      <div className="space-y-4">
        {deck.materials.map((sec, idx) => {
          const isOpen = openIds.includes(sec.id);
          return (
            <motion.div
              key={sec.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className="overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950"
            >
              <button
                type="button"
                onClick={() => toggleSection(sec.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-zinc-900/50"
              >
                <div>
                  <h2 className="text-base font-bold text-white sm:text-lg">{sec.title}</h2>
                  <p className="mt-0.5 text-xs text-zinc-500">{sec.bookRef}</p>
                </div>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-zinc-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400" />
                )}
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-4 border-t border-zinc-900 px-5 pb-5 pt-4">
                      <p className="text-sm leading-relaxed text-zinc-300">{sec.summary}</p>

                      {sec.verses && sec.verses.length > 0 && (
                        <div className="space-y-3">
                          {sec.verses.map((v) => (
                            <div
                              key={v.label}
                              className="rounded-xl border border-zinc-800/80 bg-black p-4"
                            >
                              <span className="inline-block rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-[11px] font-semibold text-emerald-400">
                                {v.label}
                              </span>
                              <p className="arabic-text mt-3 text-xl text-zinc-100 sm:text-2xl">
                                {v.arabic}
                              </p>
                              <p className="mt-3 border-t border-zinc-900 pt-2.5 text-xs leading-relaxed text-zinc-400">
                                Artinya: &ldquo;{v.translation}&rdquo;
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {sec.table && (
                        <div className="overflow-x-auto rounded-xl border border-zinc-800">
                          <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-zinc-800 bg-zinc-900/80 text-zinc-300">
                                {sec.table.headers.map((h) => (
                                  <th key={h} className="px-3.5 py-2.5 font-semibold">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-900 bg-black">
                              {sec.table.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-zinc-950">
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-3.5 py-2.5 align-top leading-relaxed ${
                                        cIdx === 0
                                          ? 'font-semibold text-zinc-100'
                                          : 'text-zinc-300'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      <ul className="space-y-2">
                        {sec.points.map((pt, pIdx) => (
                          <li
                            key={pIdx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                          >
                            <BookmarkCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-5 sm:flex-row">
        <div>
          <p className="text-sm font-bold text-white">Sudah paham materinya?</p>
          <p className="text-xs text-zinc-400">
            Lanjut kerjakan {deck.questions.length} soal flashcard (PG, PGK, Benar/Salah, Essay).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            handleStopAudio();
            onStartQuiz();
          }}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-black transition hover:bg-zinc-200 active:scale-[0.98] sm:w-auto"
        >
          Mulai {deck.questions.length} Soal Flashcard
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
