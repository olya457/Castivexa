import React from 'react';
import {Alert, Linking, Pressable, StyleSheet, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Button, Header, Panel, Screen} from '../../components/kit';
import {lakeCatalogue} from '../../data/lakes';
import {questionBank} from '../../data/quiz';
import {RootStackParamList} from '../../navigation/routes';
import {useLibrary} from '../../store/LibraryContext';
import {ink} from '../../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export function SettingsScreen({navigation}: Props) {
  const {stats, resetProgress} = useLibrary();

  const confirmReset = () => {
    Alert.alert(
      'Reset progress?',
      'This clears your bookmarks, notes and quiz history. This cannot be undone.',
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Reset', style: 'destructive', onPress: resetProgress},
      ],
    );
  };

  return (
    <Screen>
      <Header
        kicker="Castivexa"
        title="Settings"
        onBack={() => navigation.goBack()}
      />

      <Panel style={styles.about}>
        <Text style={styles.brand}>CASTIVEXA</Text>
        <Text style={styles.tagline}>An educational atlas of the world’s lakes.</Text>
        <Text style={styles.version}>Version 1.0.0</Text>
      </Panel>

      <Text style={styles.sectionTitle}>Content</Text>
      <View style={styles.statRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{lakeCatalogue.length}</Text>
          <Text style={styles.statLabel}>Lakes</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{questionBank.length}</Text>
          <Text style={styles.statLabel}>Quiz questions</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>5</Text>
          <Text style={styles.statLabel}>Continents</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Your data</Text>
      <Panel>
        <Row label="Lakes explored" value={`${stats.lakesViewed}`} />
        <Row label="Bookmarks" value={`${stats.bookmarks}`} />
        <Row label="Study notes" value={`${stats.notes}`} />
        <Row label="Quizzes taken" value={`${stats.quizzesTaken}`} last />
      </Panel>

      <View style={styles.resetBtn}>
        <Button label="Reset progress" tone="danger" onPress={confirmReset} />
      </View>

      <Text style={styles.sectionTitle}>About</Text>
      <Panel>
        <Text style={styles.aboutText}>
          Castivexa is a learning app. Figures are approximate and provided for
          education, not for navigation or safety decisions.
        </Text>
        <Pressable
          onPress={() =>
            Linking.openURL('https://en.wikipedia.org/wiki/Lake').catch(() => {})
          }>
          <Text style={styles.link}>Learn more about lakes ↗</Text>
        </Pressable>
      </Panel>
    </Screen>
  );
}

function Row({
  label,
  value,
  last,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <View style={[styles.dataRow, !last && styles.dataRowBorder]}>
      <Text style={styles.dataLabel}>{label}</Text>
      <Text style={styles.dataValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  about: {alignItems: 'center', paddingVertical: 26},
  brand: {
    color: ink.accent,
    fontWeight: '900',
    letterSpacing: 4,
    fontSize: 18,
  },
  tagline: {color: ink.secondary, marginTop: 8, textAlign: 'center'},
  version: {color: ink.secondary, marginTop: 10, fontSize: 12},
  sectionTitle: {
    color: ink.primary,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 24,
    marginBottom: 12,
  },
  statRow: {flexDirection: 'row', gap: 10},
  statBox: {
    flex: 1,
    backgroundColor: ink.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ink.hairline,
    paddingVertical: 16,
    alignItems: 'center',
  },
  statValue: {color: ink.primary, fontSize: 22, fontWeight: '900'},
  statLabel: {color: ink.secondary, fontSize: 11, marginTop: 4},
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 13,
  },
  dataRowBorder: {borderBottomWidth: 1, borderBottomColor: ink.hairline},
  dataLabel: {color: ink.secondary},
  dataValue: {color: ink.primary, fontWeight: '800'},
  resetBtn: {marginTop: 18},
  aboutText: {color: ink.secondary, lineHeight: 21},
  link: {color: ink.info, fontWeight: '700', marginTop: 14},
});
