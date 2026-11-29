import { FlashcardDeck } from '../types/flashcard';
import { deck1 } from './deck1';
import { deck2 } from './deck2';
import { deck3 } from './deck3';
import { deck4 } from './deck4';
import { deck5 } from './deck5';
import { deck6 } from './deck6';
import { deck7 } from './deck7';
import { deck8 } from './deck8';

export const FINAL_DECKS: FlashcardDeck[] = [deck7, deck8];

export const CHAPTER_DECKS: FlashcardDeck[] = [
  deck1,
  deck2,
  deck3,
  deck4,
  deck5,
  deck6,
];

export const FLASHCARD_DECKS: FlashcardDeck[] = [
  ...FINAL_DECKS,
  ...CHAPTER_DECKS,
];

export const TOTAL_QUESTIONS = FLASHCARD_DECKS.reduce(
  (sum, deck) => sum + deck.questions.length,
  0
);
