import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Header, Panel, Screen, StatTile} from '../../components/kit';
import {studyFacts} from '../../data/learning';
import {useLibrary} from '../../store/LibraryContext';
import {ink} from '../../theme/tokens';

export function ProgressScreen() {
  const {stats, lakes, results} = useLibrary();
  const total = lakes.length;
  const exploredPct = total ? Math.round((stats.lakesViewed / total) * 100) : 0;

  return (
    <Screen>
      <Header kicker="Your learning journey" title="Progress" />

      <Panel style={styles.headline}>
        <Text style={styles.headlineValue}>
          {stats.lakesViewed}
          <Text style={styles.headlineTotal}> / {total}</Text>
        </Text>
        <Text style={styles.headlineLabel}>lakes explored</Text>
        <View style={styles.track}>
          <View style={[styles.fill, {width: `${exploredPct}%`}]} />
        </View>
      </Panel>

      <View style={styles.tiles}>
        <StatTile value={stats.bookmarks} caption="Bookmarks" />
        <StatTile value={stats.notes} caption="Notes" />
        <StatTile value={stats.quizzesTaken} caption="Quizzes" />
        <StatTile value={`${stats.bestScorePct}%`} caption="Best score" accent />
      </View>

      <Text style={styles.sectionTitle}>Study fact</Text>
      <Panel style={styles.factPanel}>
        <Text style={styles.factText}>
          {studyFacts[stats.quizzesTaken % studyFacts.length]}
        </Text>
      </Panel>

      <Text style={styles.sectionTitle}>Quiz history</Text>
      {results.length === 0 ? (
        <Panel>
          <Text style={styles.empty}>
            No quizzes completed yet. Take one from the Quiz tab to start tracking
            your scores.
          </Text>
        </Panel>
      ) : (
        results.map(r => {
          const pct = Math.round((r.correct / r.total) * 100);
          return (
            <View key={r.id} style={styles.row}>
              <View style={styles.flex}>
                <Text style={styles.rowTopic}>{r.topicLabel}</Text>
                <Text style={styles.rowDate}>
                  {new Date(r.createdAt).toLocaleDateString()}
                </Text>
              </View>
              <Text
                style={[
                  styles.rowScore,
                  pct >= 50 ? styles.scoreGood : styles.scoreLow,
                ]}>
                {r.correct}/{r.total}
              </Text>
            </View>
          );
        })
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  headline: {alignItems: 'center', paddingVertical: 24},
  headlineValue: {color: ink.primary, fontSize: 40, fontWeight: '900'},
  headlineTotal: {color: ink.secondary, fontSize: 22, fontWeight: '700'},
  headlineLabel: {color: ink.secondary, marginTop: 2},
  track: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    backgroundColor: ink.surfaceRaised,
    overflow: 'hidden',
    marginTop: 16,
  },
  fill: {height: 8, backgroundColor: ink.accent},
  tiles: {flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 14},
  sectionTitle: {
    color: ink.primary,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 24,
    marginBottom: 12,
  },
  factPanel: {backgroundColor: ink.warmSurface, borderColor: ink.accent},
  factText: {color: ink.primary, lineHeight: 21},
  empty: {color: ink.secondary, lineHeight: 20},
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ink.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ink.hairline,
    padding: 14,
    marginBottom: 10,
  },
  rowTopic: {color: ink.primary, fontWeight: '700'},
  rowDate: {color: ink.secondary, fontSize: 12, marginTop: 2},
  rowScore: {fontWeight: '900', fontSize: 18},
  scoreGood: {color: ink.success},
  scoreLow: {color: ink.danger},
});
