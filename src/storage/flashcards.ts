import AsyncStorage from '@react-native-async-storage/async-storage';
import { Flashcard } from '../types/Flashcard';

const STORAGE_KEY = '@flashlux_cards_v1';

export const starterCards: Flashcard[] = [
  {
    id: 'starter-1',
    question: 'What is React Native?',
    answer: 'A framework for building native mobile apps using React and JavaScript/TypeScript.',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'starter-2',
    question: 'What is Expo?',
    answer: 'A toolkit and platform that makes React Native development faster and easier.',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'starter-3',
    question: 'Why use flashcards?',
    answer: 'They improve memory through active recall and spaced review.',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
];

export async function loadFlashcards(): Promise<Flashcard[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    await saveFlashcards(starterCards);
    return starterCards;
  }
  try {
    const parsed = JSON.parse(raw) as Flashcard[];
    return Array.isArray(parsed) ? parsed : starterCards;
  } catch {
    return starterCards;
  }
}

export async function saveFlashcards(cards: Flashcard[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}
