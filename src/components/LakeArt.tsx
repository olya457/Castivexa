import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {ink} from '../theme/tokens';
export function LakeArt({compact = false}: {compact?: boolean}) {
  return (
    <View style={[styles.scene, compact && styles.compact]}>
      <View style={styles.moon} />
      <View style={[styles.hill, styles.hillLeft]} />
      <View style={[styles.hill, styles.hillRight]} />
      <View style={styles.water} />
      <Text style={styles.pin}>◈</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scene: {
    height: 220,
    overflow: 'hidden',
    backgroundColor: '#153D5B',
    borderRadius: 18,
  },
  compact: {height: 130},
  moon: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FFB444',
    top: 32,
    right: 44,
    opacity: 0.9,
  },
  hill: {
    position: 'absolute',
    width: 230,
    height: 230,
    backgroundColor: '#0D2A3E',
    transform: [{rotate: '45deg'}],
  },
  hillLeft: {left: -26, bottom: 18},
  hillRight: {right: -30, bottom: 6, transform: [{rotate: '35deg'}]},
  water: {
    position: 'absolute',
    height: '38%',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#0C5374',
    opacity: 0.85,
  },
  pin: {
    position: 'absolute',
    color: ink.accent,
    fontSize: 26,
    left: '47%',
    top: '44%',
  },
});
