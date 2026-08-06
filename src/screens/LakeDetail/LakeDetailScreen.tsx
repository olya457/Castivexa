import React, {useEffect, useMemo, useState} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {lakeImages} from '../../assets/media';
import {
  Button,
  Field,
  Header,
  MetricGrid,
  Panel,
  Screen,
  Tag,
} from '../../components/kit';
import {formationNotes} from '../../data/learning';
import {RootStackParamList} from '../../navigation/routes';
import {useLibrary} from '../../store/LibraryContext';
import {ink} from '../../theme/tokens';
import {StudyNote} from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'LakeDetail'>;

export function LakeDetailScreen({route, navigation}: Props) {
  const {id} = route.params;
  const {lakes, notes, toggleBookmark, markViewed, addNote, removeNote} =
    useLibrary();
  const lake = useMemo(() => lakes.find(l => l.id === id), [lakes, id]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    if (lake) {
      markViewed(lake.id);
    }
  }, [lake, markViewed]);

  const lakeNotes = notes.filter(n => n.lakeId === id);

  if (!lake) {
    return (
      <Screen>
        <Header title="Not found" onBack={() => navigation.goBack()} />
        <Text style={styles.missing}>This lake is no longer available.</Text>
      </Screen>
    );
  }

  const saveNote = () => {
    const body = draft.trim();
    if (!body) {
      return;
    }
    const note: StudyNote = {
      id: `${Date.now()}-${Math.round(Math.random() * 1e4)}`,
      lakeId: lake.id,
      lakeName: lake.name,
      body,
      createdAt: new Date().toISOString(),
    };
    addNote(note);
    setDraft('');
  };

  return (
    <Screen>
      <Header
        kicker={`${lake.region}, ${lake.country}`}
        title={lake.name}
        onBack={() => navigation.goBack()}
        trailing={
          <Pressable
            style={[styles.mark, lake.bookmarked && styles.markActive]}
            onPress={() => toggleBookmark(lake.id)}>
            <Text style={styles.markText}>{lake.bookmarked ? '★' : '☆'}</Text>
          </Pressable>
        }
      />

      <Image source={lakeImages[lake.id]} style={styles.hero} />

      <View style={styles.tagRow}>
        <Tag text={lake.continent} />
        <Tag text={lake.formation} />
      </View>

      <Text style={styles.summary}>{lake.summary}</Text>

      <Text style={styles.sectionTitle}>Key facts</Text>
      <MetricGrid lake={lake} />

      <Text style={styles.sectionTitle}>Overview</Text>
      <Panel>
        <Text style={styles.para}>{lake.overview}</Text>
        <Text style={styles.formationNote}>
          {formationNotes[lake.formation]}
        </Text>
      </Panel>

      <Text style={styles.sectionTitle}>Highlights</Text>
      <Panel>
        {lake.highlights.map(item => (
          <View key={item} style={styles.bullet}>
            <Text style={styles.bulletDot}>◆</Text>
            <Text style={styles.bulletText}>{item}</Text>
          </View>
        ))}
      </Panel>

      <Text style={styles.sectionTitle}>Did you know?</Text>
      {lake.trivia.map(item => (
        <View key={item} style={styles.trivia}>
          <Text style={styles.triviaText}>{item}</Text>
        </View>
      ))}

      <Text style={styles.sectionTitle}>My notes</Text>
      <Field
        placeholder="Write a study note about this lake…"
        value={draft}
        onChangeText={setDraft}
        multiline
      />
      <View style={styles.saveBtn}>
        <Button label="Save note" onPress={saveNote} tone="ghost" />
      </View>
      {lakeNotes.map(note => (
        <View key={note.id} style={styles.noteRow}>
          <Text style={styles.noteText}>{note.body}</Text>
          <Pressable onPress={() => removeNote(note.id)}>
            <Text style={styles.noteDelete}>Remove</Text>
          </Pressable>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  missing: {color: ink.secondary},
  mark: {
    width: 42,
    height: 42,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: ink.hairline,
    backgroundColor: ink.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markActive: {backgroundColor: ink.accent, borderColor: ink.accent},
  markText: {fontSize: 18, color: ink.primary},
  hero: {width: '100%', height: 210, borderRadius: 18},
  tagRow: {flexDirection: 'row', gap: 8, marginTop: 14},
  summary: {color: ink.primary, fontSize: 16, lineHeight: 23, marginTop: 14},
  sectionTitle: {
    color: ink.primary,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 24,
    marginBottom: 12,
  },
  para: {color: ink.secondary, lineHeight: 22, fontSize: 14},
  formationNote: {
    color: ink.info,
    marginTop: 12,
    fontSize: 13,
    fontWeight: '700',
  },
  bullet: {flexDirection: 'row', gap: 10, paddingVertical: 6},
  bulletDot: {color: ink.accent, fontSize: 12, marginTop: 3},
  bulletText: {color: ink.primary, flex: 1, lineHeight: 20},
  trivia: {
    backgroundColor: ink.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ink.hairline,
    padding: 14,
    marginBottom: 10,
  },
  triviaText: {color: ink.secondary, lineHeight: 20},
  saveBtn: {marginTop: 10},
  noteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    backgroundColor: ink.surfaceRaised,
    borderRadius: 12,
    padding: 13,
    marginTop: 10,
  },
  noteText: {color: ink.primary, flex: 1, lineHeight: 20},
  noteDelete: {color: ink.danger, fontWeight: '700', fontSize: 12},
});
