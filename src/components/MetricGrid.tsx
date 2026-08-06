import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {corner, ink} from '../theme/tokens';
import {Lake} from '../types';

function formatKm2(value: number): string {
  return value >= 1000
    ? `${(value / 1000).toFixed(value >= 10000 ? 0 : 1)}k`
    : `${value}`;
}

export function MetricGrid({lake}: {lake: Lake}) {
  const cells = [
    {label: 'Max depth', value: `${lake.metrics.maxDepthM} m`},
    {label: 'Surface area', value: `${formatKm2(lake.metrics.areaKm2)} km²`},
    {label: 'Elevation', value: `${lake.metrics.elevationM} m`},
    {label: 'Formation', value: lake.formation},
  ];
  return (
    <View style={styles.grid}>
      {cells.map(cell => (
        <View key={cell.label} style={styles.cell}>
          <Text style={styles.value}>{cell.value}</Text>
          <Text style={styles.label}>{cell.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {flexDirection: 'row', flexWrap: 'wrap', gap: 10},
  cell: {
    flexGrow: 1,
    flexBasis: '46%',
    backgroundColor: ink.surfaceRaised,
    borderRadius: corner.sm,
    borderWidth: 1,
    borderColor: ink.hairline,
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  value: {color: ink.primary, fontSize: 18, fontWeight: '800'},
  label: {color: ink.secondary, fontSize: 12, marginTop: 3},
});
