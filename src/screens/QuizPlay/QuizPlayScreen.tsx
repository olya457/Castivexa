import React, {useMemo, useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Button, Header, Panel, Screen} from '../../components/kit';
import {questionBank} from '../../data/quiz';
import {RootStackParamList} from '../../navigation/routes';
import {useLibrary} from '../../store/LibraryContext';
import {ink} from '../../theme/tokens';
import {QuizQuestion, QuizResult} from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'QuizPlay'>;

const MAX_QUESTIONS = 8;

function shuffle<T>(input: T[]): T[] {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function QuizPlayScreen({route, navigation}: Props) {
  const {topic} = route.params ?? {};
  const {recordResult} = useLibrary();

  const questions = useMemo<QuizQuestion[]>(() => {
    const pool = topic
      ? questionBank.filter(q => q.topic === topic)
      : questionBank;
    return shuffle(pool).slice(0, MAX_QUESTIONS);
  }, [topic]);

  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);

  const question = questions[index];
  const topicLabel = topic ?? 'Mixed';

  const choose = (optionIndex: number) => {
    if (picked !== null) {
      return;
    }
    setPicked(optionIndex);
    if (optionIndex === question.answerIndex) {
      setCorrect(c => c + 1);
    }
  };

  const next = () => {
    if (index + 1 < questions.length) {
      setIndex(i => i + 1);
      setPicked(null);
    } else {
      if (!saved) {
        const result: QuizResult = {
          id: `${Date.now()}`,
          createdAt: new Date().toISOString(),
          topicLabel,
          total: questions.length,
          correct,
        };
        recordResult(result);
        setSaved(true);
      }
      setFinished(true);
    }
  };

  if (finished) {
    const pct = Math.round((correct / questions.length) * 100);
    return (
      <Screen>
        <Header
          kicker={topicLabel}
          title="Quiz complete"
          onBack={() => navigation.goBack()}
        />
        <Panel style={styles.summary}>
          <Text style={styles.score}>
            {correct}/{questions.length}
          </Text>
          <Text style={styles.pct}>{pct}% correct</Text>
          <Text style={styles.verdict}>
            {pct >= 80
              ? 'Outstanding — you know your lakes!'
              : pct >= 50
              ? 'Nice work. Revisit the Learn tab to go further.'
              : 'Keep exploring — every lake has a story to remember.'}
          </Text>
        </Panel>
        <View style={styles.actions}>
          <Button label="Back to quizzes" onPress={() => navigation.goBack()} />
        </View>
      </Screen>
    );
  }

  const answered = picked !== null;

  return (
    <Screen>
      <Header
        kicker={`Question ${index + 1} of ${questions.length}`}
        title={topicLabel}
        onBack={() => navigation.goBack()}
      />

      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            {width: `${((index + (answered ? 1 : 0)) / questions.length) * 100}%`},
          ]}
        />
      </View>

      <Text style={styles.prompt}>{question.prompt}</Text>

      {question.options.map((option, i) => {
        const isAnswer = i === question.answerIndex;
        const isPicked = i === picked;
        return (
          <Pressable
            key={option}
            disabled={answered}
            onPress={() => choose(i)}
            style={[
              styles.option,
              answered && isAnswer && styles.optionCorrect,
              answered && isPicked && !isAnswer && styles.optionWrong,
            ]}>
            <Text style={styles.optionText}>{option}</Text>
            {answered && isAnswer && <Text style={styles.tick}>✓</Text>}
            {answered && isPicked && !isAnswer && (
              <Text style={styles.cross}>✕</Text>
            )}
          </Pressable>
        );
      })}

      {answered && (
        <Panel style={styles.explain}>
          <Text style={styles.explainLabel}>
            {picked === question.answerIndex ? 'Correct' : 'Explanation'}
          </Text>
          <Text style={styles.explainText}>{question.explanation}</Text>
        </Panel>
      )}

      {answered && (
        <View style={styles.actions}>
          <Button
            label={index + 1 < questions.length ? 'Next question' : 'See results'}
            onPress={next}
          />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: ink.surfaceRaised,
    overflow: 'hidden',
  },
  progressFill: {height: 6, backgroundColor: ink.accent},
  prompt: {
    color: ink.primary,
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 28,
    marginTop: 20,
    marginBottom: 18,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: ink.surface,
    borderWidth: 1,
    borderColor: ink.hairline,
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  optionCorrect: {borderColor: ink.success, backgroundColor: 'rgba(55,195,145,0.14)'},
  optionWrong: {borderColor: ink.danger, backgroundColor: 'rgba(239,83,80,0.14)'},
  optionText: {color: ink.primary, fontSize: 15, flex: 1, fontWeight: '600'},
  tick: {color: ink.success, fontWeight: '900', fontSize: 16},
  cross: {color: ink.danger, fontWeight: '900', fontSize: 16},
  explain: {marginTop: 8},
  explainLabel: {
    color: ink.accent,
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 6,
  },
  explainText: {color: ink.secondary, lineHeight: 21},
  actions: {marginTop: 18},
  summary: {alignItems: 'center', paddingVertical: 30, marginTop: 10},
  score: {color: ink.primary, fontSize: 48, fontWeight: '900'},
  pct: {color: ink.accent, fontSize: 18, fontWeight: '800', marginTop: 4},
  verdict: {
    color: ink.secondary,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 16,
    maxWidth: 280,
  },
});
