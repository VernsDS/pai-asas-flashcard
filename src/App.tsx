import { useEffect, useState } from 'react';
import { FLASHCARD_DECKS } from './data';
import { AnswerRecord } from './types/flashcard';
import { DeckHomeView } from './components/DeckHomeView';
import { MaterialBreakdownView } from './components/MaterialBreakdownView';
import { FlashcardQuizView } from './components/FlashcardQuizView';

const STORAGE_KEY = 'pai_asas_kelas7_progress_v1';

type ViewMode = 'home' | 'material' | 'quiz';

function loadSavedProgress(): Record<string, Record<string, AnswerRecord>> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed;
    }
    return {};
  } catch {
    return {};
  }
}

export default function App() {
  const [view, setView] = useState<ViewMode>('home');
  const [activeDeckId, setActiveDeckId] = useState<string>(FLASHCARD_DECKS[0].id);
  const [progress, setProgress] = useState<Record<string, Record<string, AnswerRecord>>>(() =>
    loadSavedProgress()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [progress]);

  const activeDeck =
    FLASHCARD_DECKS.find((d) => d.id === activeDeckId) ?? FLASHCARD_DECKS[0];

  const handleOpenMaterial = (deckId: string) => {
    setActiveDeckId(deckId);
    setView('material');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuiz = (deckId: string) => {
    setActiveDeckId(deckId);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveAnswer = (record: AnswerRecord) => {
    setProgress((prev) => ({
      ...prev,
      [activeDeck.id]: {
        ...(prev[activeDeck.id] || {}),
        [record.questionId]: record,
      },
    }));
  };

  const handleResetDeck = () => {
    setProgress((prev) => {
      const next = { ...prev };
      delete next[activeDeck.id];
      return next;
    });
  };

  const handleResetAll = () => {
    setProgress({});
  };

  return (
    <div className="min-h-screen bg-black bg-grid-dark text-zinc-100">
      {view === 'home' && (
        <DeckHomeView
          decks={FLASHCARD_DECKS}
          progress={progress}
          onOpenMaterial={handleOpenMaterial}
          onOpenQuiz={handleOpenQuiz}
          onResetAll={handleResetAll}
        />
      )}

      {view === 'material' && (
        <MaterialBreakdownView
          deck={activeDeck}
          onBack={() => {
            setView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onStartQuiz={() => {
            setView('quiz');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {view === 'quiz' && (
        <FlashcardQuizView
          deck={activeDeck}
          deckProgress={progress[activeDeck.id] || {}}
          onSaveAnswer={handleSaveAnswer}
          onResetDeck={handleResetDeck}
          onBackHome={() => {
            setView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenMaterial={() => {
            setView('material');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}
    </div>
  );
}
