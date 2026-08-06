import React, {useMemo, useState} from 'react';
import {Image, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {brandMarkImage, lakeImages} from '../../assets/media';
import {
  EmptyState,
  Field,
  Header,
  Reveal,
  Screen,
  Tag,
} from '../../components/kit';
import {studyFacts} from '../../data/learning';
import {useRootNav} from '../../navigation/useRootNav';
import {useLibrary} from '../../store/LibraryContext';
import {ink} from '../../theme/tokens';
import {Continent} from '../../types';

const FILTERS: Array<Continent | 'All'> = [
  'All',
  'Europe',
  'North America',
  'South America',
  'Asia',
  'Oceania',
];

export function LearnScreen() {
  const {lakes} = useLibrary();
  const nav = useRootNav();
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState<Continent | 'All'>('All');
  const fact = useMemo(
    () => studyFacts[new Date().getDate() % studyFacts.length],
    [],
  );

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lakes.filter(lake => {
      const matchesRegion = region === 'All' || lake.continent === region;
      const matchesQuery =
        !q ||
        `${lake.name} ${lake.country} ${lake.region} ${lake.formation}`
          .toLowerCase()
          .includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [lakes, query, region]);

  return (
    <Screen>
      <Header
        kicker="World lake atlas"
        title="Discover"
        mark={brandMarkImage}
        trailing={
          <Pressable style={styles.gear} onPress={() => nav.navigate('Settings')}>
            <Text style={styles.gearText}>⚙</Text>
          </Pressable>
        }
      />

      <View style={styles.factCard}>
        <Text style={styles.factLabel}>Did you know?</Text>
        <Text style={styles.factText}>{fact}</Text>
      </View>

      <Field
        placeholder="Search lakes, countries, formations…"
        value={query}
        onChangeText={setQuery}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filters}
        contentContainerStyle={styles.filtersInner}>
        {FILTERS.map(f => (
          <Tag
            key={f}
            text={f}
            active={region === f}
            onPress={() => setRegion(f)}
          />
        ))}
      </ScrollView>

      {list.map((lake, i) => (
        <Reveal key={lake.id} delay={i * 60}>
          <Pressable
            style={styles.card}
            onPress={() => nav.navigate('LakeDetail', {id: lake.id})}>
            <Image source={lakeImages[lake.id]} style={styles.photo} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{lake.formation}</Text>
            </View>
            <View style={styles.body}>
              <Text style={styles.location}>
                ◈ {lake.region}, {lake.country}
              </Text>
              <Text style={styles.name}>{lake.name}</Text>
              <Text style={styles.summary} numberOfLines={2}>
                {lake.summary}
              </Text>
              <View style={styles.metaRow}>
                <Text style={styles.meta}>▼ {lake.metrics.maxDepthM} m deep</Text>
                <Text style={styles.meta}>◺ {lake.metrics.areaKm2} km²</Text>
              </View>
            </View>
          </Pressable>
        </Reveal>
      ))}

      {list.length === 0 && (
        <EmptyState
          glyph="🔍"
          title="No lakes found"
          message="Try a different search term or region filter."
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  gear: {
    width: 42,
    height: 42,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: ink.hairline,
    backgroundColor: ink.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gearText: {fontSize: 16},
  factCard: {
    backgroundColor: ink.warmSurface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: ink.accent,
    padding: 14,
    marginBottom: 14,
  },
  factLabel: {
    color: ink.accent,
    fontWeight: '800',
    fontSize: 11,
    letterSpacing: 1,
    marginBottom: 4,
  },
  factText: {color: ink.primary, lineHeight: 20, fontSize: 14},
  filters: {marginTop: 12, marginBottom: 2},
  filtersInner: {gap: 8, paddingRight: 12},
  card: {
    marginTop: 16,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: ink.surface,
    borderWidth: 1,
    borderColor: ink.hairline,
  },
  photo: {width: '100%', height: 168},
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(7, 23, 36, 0.82)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: ink.hairline,
  },
  badgeText: {color: ink.primary, fontSize: 11, fontWeight: '800'},
  body: {padding: 16},
  location: {color: ink.info, fontSize: 12, fontWeight: '700'},
  name: {color: ink.primary, fontSize: 21, fontWeight: '800', marginTop: 5},
  summary: {color: ink.secondary, lineHeight: 20, marginTop: 6},
  metaRow: {flexDirection: 'row', gap: 16, marginTop: 12},
  meta: {color: ink.secondary, fontSize: 12, fontWeight: '700'},
});
