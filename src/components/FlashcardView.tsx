import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Flashcard } from '../types/Flashcard';

type Props = {
  card: Flashcard;
  showAnswer: boolean;
  onToggleAnswer: () => void;
};

export function FlashcardView({ card, showAnswer, onToggleAnswer }: Props) {
  return (
    <LinearGradient colors={["#252A44", "#111523"]} style={styles.card}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{showAnswer ? 'ANSWER' : 'QUESTION'}</Text>
      </View>

      <Text style={styles.mainText}>{showAnswer ? card.answer : card.question}</Text>

      <Pressable onPress={onToggleAnswer} style={({ pressed }) => [styles.answerButton, pressed && styles.pressed]}>
        <Text style={styles.answerButtonText}>{showAnswer ? 'Hide Answer' : 'Show Answer'}</Text>
      </Pressable>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 330,
    borderRadius: 34,
    padding: 26,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 14 },
    elevation: 10,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: 'rgba(217,180,90,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(217,180,90,0.35)',
  },
  badgeText: {
    color: '#F5D98B',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  mainText: {
    color: '#F8F4EA',
    fontSize: 26,
    lineHeight: 36,
    fontWeight: '800',
    textAlign: 'center',
    paddingVertical: 28,
  },
  answerButton: {
    backgroundColor: '#D9B45A',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
  },
  answerButtonText: {
    color: '#111523',
    fontWeight: '900',
    fontSize: 16,
  },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
});
