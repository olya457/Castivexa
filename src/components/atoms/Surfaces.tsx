import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import {corner, ink} from '../../theme/tokens';

export function Panel({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.panel, style]}>{children}</View>;
}

export function Tag({
  text,
  active,
  onPress,
}: {
  text: string;
  active?: boolean;
  onPress?: () => void;
}) {
  const Wrapper: React.ComponentType<any> = onPress ? Pressable : View;
  return (
    <Wrapper
      onPress={onPress}
      style={[styles.tag, active && styles.tagActive]}>
      <Text style={[styles.tagText, active && styles.tagTextActive]}>
        {text}
      </Text>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: ink.surface,
    borderRadius: corner.md,
    borderWidth: 1,
    borderColor: ink.hairline,
    padding: 16,
  },
  tag: {
    paddingVertical: 8,
    paddingHorizontal: 13,
    borderRadius: corner.sm,
    backgroundColor: ink.surface,
    borderWidth: 1,
    borderColor: ink.hairline,
  },
  tagActive: {backgroundColor: ink.info, borderColor: ink.info},
  tagText: {color: ink.secondary, fontWeight: '700', fontSize: 12},
  tagTextActive: {color: 'white'},
});
