import React, {useRef, useState} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import MapView, {Marker, PROVIDER_DEFAULT, Region} from 'react-native-maps';
import {lakeImages} from '../../assets/media';
import {Button, Header, Screen, Tag} from '../../components/kit';
import {useRootNav} from '../../navigation/useRootNav';
import {useLibrary} from '../../store/LibraryContext';
import {ink} from '../../theme/tokens';

const INITIAL_REGION: Region = {
  latitude: 30,
  longitude: 10,
  latitudeDelta: 120,
  longitudeDelta: 120,
};

export function AtlasScreen() {
  const {lakes} = useLibrary();
  const nav = useRootNav();
  const mapRef = useRef<MapView>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = lakes.find(l => l.id === selectedId) ?? null;

  const openLake = (lat: number, lng: number, id: string) => {
    setSelectedId(id);
    mapRef.current?.animateToRegion(
      {latitude: lat, longitude: lng, latitudeDelta: 10, longitudeDelta: 10},
      450,
    );
  };

  return (
    <Screen scroll={false}>
      <Header kicker="Where on Earth" title="Atlas" />

      <View style={styles.mapWrap}>
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFill}
          provider={PROVIDER_DEFAULT}
          initialRegion={INITIAL_REGION}
          showsPointsOfInterest={false}
          showsCompass={false}
          toolbarEnabled={false}>
          {lakes.map(lake => (
            <Marker
              key={lake.id}
              coordinate={{
                latitude: lake.coordinates[0],
                longitude: lake.coordinates[1],
              }}
              pinColor={lake.id === selectedId ? '#FF8618' : '#2D9DEC'}
              onPress={() =>
                openLake(lake.coordinates[0], lake.coordinates[1], lake.id)
              }
            />
          ))}
        </MapView>

        {!selected && (
          <View style={styles.hintBar} pointerEvents="none">
            <Text style={styles.hintText}>
              Tap a marker to explore one of {lakes.length} lakes
            </Text>
          </View>
        )}

        {selected && (
          <View style={styles.popup}>
            <Pressable
              style={styles.close}
              onPress={() => setSelectedId(null)}
              hitSlop={10}>
              <Text style={styles.closeText}>✕</Text>
            </Pressable>

            <View style={styles.popupTop}>
              <Image source={lakeImages[selected.id]} style={styles.thumb} />
              <View style={styles.popupInfo}>
                <Text style={styles.name} numberOfLines={1}>
                  {selected.name}
                </Text>
                <Text style={styles.place} numberOfLines={2}>
                  {selected.region}, {selected.country}
                </Text>
                <View style={styles.tags}>
                  <Tag text={selected.continent} />
                  <Tag text={`${selected.metrics.maxDepthM} m`} />
                </View>
              </View>
            </View>

            <Button
              label="View details →"
              onPress={() => nav.navigate('LakeDetail', {id: selected.id})}
            />
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  mapWrap: {
    flex: 1,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: ink.hairline,
    marginBottom: 6,
  },
  hintBar: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: 'rgba(7, 23, 36, 0.86)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: ink.hairline,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  hintText: {color: ink.secondary, fontSize: 13, textAlign: 'center'},
  popup: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: ink.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: ink.hairline,
    padding: 14,
    gap: 14,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 16,
    shadowOffset: {width: 0, height: 8},
    elevation: 10,
  },
  close: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 2,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: ink.surfaceRaised,
    borderWidth: 1,
    borderColor: ink.hairline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {color: ink.primary, fontSize: 13, fontWeight: '800'},
  popupTop: {flexDirection: 'row', gap: 14, paddingRight: 30},
  thumb: {width: 84, height: 84, borderRadius: 12},
  popupInfo: {flex: 1},
  name: {color: ink.primary, fontSize: 18, fontWeight: '800'},
  place: {color: ink.secondary, marginTop: 3, lineHeight: 18, fontSize: 13},
  tags: {flexDirection: 'row', gap: 8, marginTop: 10},
});
