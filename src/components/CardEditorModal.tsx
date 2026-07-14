import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Flashcard } from '../types/Flashcard';

type Props = {
  visible: boolean;
  editingCard: Flashcard | null;
  onClose: () => void;
  onSave: (question: string, answer: string) => void;
};

export function CardEditorModal({ visible, editingCard, onClose, onSave }: Props) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setQuestion(editingCard?.question ?? '');
    setAnswer(editingCard?.answer ?? '');
    setError('');
  }, [editingCard, visible]);

  const submit = () => {
    if (!question.trim() || !answer.trim()) {
      setError('Please write both question and answer.');
      return;
    }
    onSave(question.trim(), answer.trim());
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.overlay}>
        <LinearGradient colors={["#1E2338", "#0C0F1A"]} style={styles.sheet}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.title}>{editingCard ? 'Edit Flashcard' : 'New Flashcard'}</Text>
              <Text style={styles.subtitle}>Make your study deck personal.</Text>
            </View>
            <Pressable onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeText}>×</Text>
            </Pressable>
          </View>

          <Text style={styles.label}>Question</Text>
          <TextInput
            value={question}
            onChangeText={setQuestion}
            placeholder="Write the front side question"
            placeholderTextColor="#7E849B"
            multiline
            style={styles.input}
          />

          <Text style={styles.label}>Answer</Text>
          <TextInput
            value={answer}
            onChangeText={setAnswer}
            placeholder="Write the back side answer"
            placeholderTextColor="#7E849B"
            multiline
            style={[styles.input, styles.answerInput]}
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable onPress={submit} style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}>
            <Text style={styles.saveText}>{editingCard ? 'Save Changes' : 'Add Card'}</Text>
          </Pressable>
        </LinearGradient>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.58)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    padding: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  title: { color: '#FFFFFF', fontSize: 24, fontWeight: '900' },
  subtitle: { color: '#9BA2BD', marginTop: 4 },
  closeButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#fff', fontSize: 30, marginTop: -2 },
  label: { color: '#F5D98B', fontWeight: '800', marginBottom: 8, marginTop: 12 },
  input: {
    minHeight: 92,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    color: '#FFFFFF',
    padding: 15,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  answerInput: { minHeight: 120 },
  error: { color: '#FF9B9B', marginTop: 12, fontWeight: '700' },
  saveButton: { marginTop: 18, backgroundColor: '#D9B45A', borderRadius: 18, paddingVertical: 16, alignItems: 'center' },
  saveText: { color: '#0C0F1A', fontSize: 16, fontWeight: '900' },
  pressed: { opacity: 0.8 },
});
