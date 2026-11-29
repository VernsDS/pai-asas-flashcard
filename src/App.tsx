import { useEffect, useState } from 'react';
import { ALL_DECKS, getDecksBySubject } from './data';
import { AnswerRecord, SubjectId } from './types/flashcard';
import { SubjectSelectView } from './components/SubjectSelectView';
import { DeckHomeView } from './components/DeckHomeView';
import { MaterialBreakdownView } from './components/MaterialBreakdownView';
import { FlashcardQuizView } from './components/FlashcardQuizView';

const STORAGE_KEY = 'asas_pai_mtk_kelas7_progress_v2';

type ViewMode = 'subject' | 'home' | 'material' | 'quiz';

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
  const [view, setView] = useState<ViewMode>('subject');
  const [subject, setSubject] = useState<SubjectId>('pai');
  const [activeDeckId, setActiveDeckId] = useState<string>(ALL_DECKS[0].id);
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

  const activeDeck = ALL_DECKS.find((d) => d.id === activeDeckId) ?? ALL_DECKS[0];

  const handleSelectSubject = (subj: SubjectId) => {
    setSubject(subj);
    const firstDeck = getDecksBySubject(subj).all[0];
    if (firstDeck) setActiveDeckId(firstDeck.id);
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

  const handleResetSubject = (deckIds: string[]) => {
    setProgress((prev) => {
      const next = { ...prev };
      deckIds.forEach((id) => {
        delete next[id];
      });
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-black bg-grid-dark text-zinc-100">
      {view === 'subject' && (
        <SubjectSelectView
          progress={progress}
          onSelectSubject={handleSelectSubject}
        />
      )}

      {view === 'home' && (
        <DeckHomeView
          subject={subject}
          progress={progress}
          onSwitchSubject={handleSelectSubject}
          onBackToSubjects={() => {
            setView('subject');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenMaterial={handleOpenMaterial}
          onOpenQuiz={handleOpenQuiz}
          onResetSubject={handleResetSubject}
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
