import React, {useState} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {lakeImages} from '../../assets/media';
import {
  EmptyState,
  Header,
  Panel,
  Screen,
  Tag,
} from '../../components/kit';
import {useRootNav} from '../../navigation/useRootNav';
import {useLibrary} from '../../store/LibraryContext';
import {ink} from '../../theme/tokens';

type Segment = 'Bookmarks' | 'Notes';

export function LibraryScreen() {
  const {lakes, notes, removeNote} = useLibrary();
  const nav = useRootNav();
  const [segment, setSegment] = useState<Segment>('Bookmarks');
  const bookmarked = lakes.filter(l => l.bookmarked);

  return (
    <Screen>
      <Header kicker="Saved for later" title="Library" />

      <View style={styles.segments}>
        <Tag
          text={`Bookmarks (${bookmarked.length})`}
          active={segment === 'Bookmarks'}
          onPress={() => setSegment('Bookmarks')}
        />
        <Tag
          text={`Notes (${notes.length})`}
          active={segment === 'Notes'}
          onPress={() => setSegment('Notes')}
        />
      </View>

      {segment === 'Bookmarks' ? (
        bookmarked.length === 0 ? (
          <EmptyState
            glyph="🔖"
            title="No bookmarks yet"
            message="Open any lake and tap the star to keep it here for quick study."
          />
        ) : (
          bookmarked.map(lake => (
            <Pressable
              key={lake.id}
              style={styles.card}
              onPress={() => nav.navigate('LakeDetail', {id: lake.id})}>
              <Image source={lakeImages[lake.id]} style={styles.thumb} />
              <View style={styles.cardBody}>
                <View style={styles.flex}>
                  <Text style={styles.name}>{lake.name}</Text>
                  <Text style={styles.place}>
                    {lake.region}, {lake.country}
                  </Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </View>
            </Pressable>
          ))
        )
      ) : notes.length === 0 ? (
        <EmptyState
          glyph="✎"
          title="No notes yet"
          message="Write study notes from a lake’s profile and they’ll collect here."
        />
      ) : (
        notes.map(note => (
          <Panel key={note.id} style={styles.note}>
            <Pressable onPress={() => nav.navigate('LakeDetail', {id: note.lakeId})}>
              <Text style={styles.noteLake}>{note.lakeName}</Text>
            </Pressable>
            <Text style={styles.noteBody}>{note.body}</Text>
            <View style={styles.noteFooter}>
              <Text style={styles.noteDate}>
                {new Date(note.createdAt).toLocaleDateString()}
              </Text>
              <Pressable onPress={() => removeNote(note.id)}>
                <Text style={styles.noteDelete}>Remove</Text>
              </Pressable>
            </View>
          </Panel>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  segments: {flexDirection: 'row', gap: 8, marginBottom: 6},
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ink.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: ink.hairline,
    padding: 10,
    marginTop: 12,
  },
  thumb: {width: 64, height: 64, borderRadius: 12},
  cardBody: {flex: 1, marginLeft: 14, flexDirection: 'row', alignItems: 'center'},
  flex: {flex: 1},
  name: {color: ink.primary, fontSize: 16, fontWeight: '800'},
  place: {color: ink.secondary, fontSize: 12, marginTop: 3},
  chevron: {color: ink.secondary, fontSize: 24, marginLeft: 8},
  note: {marginTop: 12},
  noteLake: {color: ink.info, fontWeight: '800', marginBottom: 6},
  noteBody: {color: ink.primary, lineHeight: 21},
  noteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  noteDate: {color: ink.secondary, fontSize: 12},
  noteDelete: {color: ink.danger, fontWeight: '700', fontSize: 12},
});
