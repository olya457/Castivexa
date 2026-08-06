import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {corner, ink} from '../theme/tokens';

export function StatTile({
  value,
  caption,
  accent,
}: {
  value: string | number;
  caption: string;
  accent?: boolean;
}) {
  return (
    <View style={[styles.tile, accent && styles.tileAccent]}>
      <Text style={[styles.value, accent && styles.valueAccent]}>{value}</Text>
      <Text style={styles.caption}>{caption}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flexGrow: 1,
    flexBasis: '30%',
    backgroundColor: ink.surface,
    borderRadius: corner.md,
    borderWidth: 1,
    borderColor: ink.hairline,
    paddingVertical: 18,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  tileAccent: {backgroundColor: ink.warmSurface, borderColor: ink.accent},
  value: {color: ink.primary, fontSize: 24, fontWeight: '900'},
  valueAccent: {color: ink.accent},
  caption: {color: ink.secondary, fontSize: 11, marginTop: 4, textAlign: 'center'},
});
