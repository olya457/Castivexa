import React, {useMemo, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Button, Header, Panel, Screen, Tag} from '../../components/kit';
import {questionBank} from '../../data/quiz';
import {useRootNav} from '../../navigation/useRootNav';
import {useLibrary} from '../../store/LibraryContext';
import {ink} from '../../theme/tokens';

export function QuizScreen() {
  const {results, stats} = useLibrary();
  const nav = useRootNav();
  const [topic, setTopic] = useState<string>('Mixed');

  const topics = useMemo(() => {
    const set = new Set(questionBank.map(q => q.topic));
    return ['Mixed', ...Array.from(set)];
  }, []);

  const pool =
    topic === 'Mixed'
      ? questionBank
      : questionBank.filter(q => q.topic === topic);

  return (
    <Screen>
      <Header kicker="Test your knowledge" title="Quiz" />

      <Panel style={styles.hero}>
        <Text style={styles.heroValue}>{stats.bestScorePct}%</Text>
        <Text style={styles.heroLabel}>Your best score</Text>
        <View style={styles.heroMeta}>
          <Text style={styles.heroMetaText}>{stats.quizzesTaken} taken</Text>
          <Text style={styles.heroMetaText}>{questionBank.length} in bank</Text>
        </View>
      </Panel>

      <Text style={styles.sectionTitle}>Choose a topic</Text>
      <View style={styles.topics}>
        {topics.map(t => (
          <Tag key={t} text={t} active={topic === t} onPress={() => setTopic(t)} />
        ))}
      </View>

      <View style={styles.start}>
        <Button
          label={`Start ${pool.length}-question quiz`}
          onPress={() =>
            nav.navigate('QuizPlay', {
              topic: topic === 'Mixed' ? undefined : topic,
            })
          }
        />
      </View>

      <Text style={styles.sectionTitle}>Recent results</Text>
      {results.length === 0 ? (
        <Panel>
          <Text style={styles.empty}>
            You haven’t taken a quiz yet. Your scores will appear here.
          </Text>
        </Panel>
      ) : (
        results.slice(0, 6).map(r => (
          <View key={r.id} style={styles.resultRow}>
            <View style={styles.flex}>
              <Text style={styles.resultTopic}>{r.topicLabel}</Text>
              <Text style={styles.resultDate}>
                {new Date(r.createdAt).toLocaleDateString()}
              </Text>
            </View>
            <Text style={styles.resultScore}>
              {r.correct}/{r.total}
            </Text>
          </View>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  hero: {alignItems: 'center', paddingVertical: 26},
  heroValue: {color: ink.accent, fontSize: 46, fontWeight: '900'},
  heroLabel: {color: ink.secondary, marginTop: 4},
  heroMeta: {flexDirection: 'row', gap: 20, marginTop: 14},
  heroMetaText: {color: ink.primary, fontWeight: '700', fontSize: 13},
  sectionTitle: {
    color: ink.primary,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 24,
    marginBottom: 12,
  },
  topics: {flexDirection: 'row', flexWrap: 'wrap', gap: 8},
  start: {marginTop: 20},
  empty: {color: ink.secondary, lineHeight: 20},
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ink.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ink.hairline,
    padding: 14,
    marginBottom: 10,
  },
  resultTopic: {color: ink.primary, fontWeight: '700'},
  resultDate: {color: ink.secondary, fontSize: 12, marginTop: 2},
  resultScore: {color: ink.accent, fontWeight: '900', fontSize: 18},
});
