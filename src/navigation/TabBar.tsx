import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {ink} from '../theme/tokens';
import {TAB_META, TabName} from './routes';

export function TabBar({state, navigation}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, {paddingBottom: Math.max(insets.bottom, 12)}]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const meta = TAB_META[route.name as TabName];
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };
        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={{selected: focused}}
            accessibilityLabel={meta.label}
            style={styles.item}
            onPress={onPress}>
            <View style={[styles.badge, focused && styles.badgeActive]}>
              <Text style={[styles.glyph, focused && styles.glyphActive]}>
                {meta.glyph}
              </Text>
            </View>
            <Text style={[styles.label, focused && styles.labelActive]}>
              {meta.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    paddingTop: 8,
    paddingHorizontal: 8,
    backgroundColor: '#091D2C',
    borderTopWidth: 1,
    borderTopColor: ink.hairline,
  },
  item: {flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3},
  badge: {
    width: 46,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0F2A3D',
    borderWidth: 1,
    borderColor: ink.hairline,
  },
  badgeActive: {
    backgroundColor: 'rgba(255, 134, 24, 0.18)',
    borderColor: ink.accent,
  },
  glyph: {fontSize: 20, opacity: 0.72},
  glyphActive: {opacity: 1},
  label: {fontSize: 10, color: ink.secondary, fontWeight: '700'},
  labelActive: {color: ink.accent},
});
