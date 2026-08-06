import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {corner, glow, ink} from '../../theme/tokens';

type ButtonTone = 'solid' | 'ghost' | 'danger' | 'success';

export function Button({
  label,
  onPress,
  tone = 'solid',
  disabled = false,
}: {
  label: string;
  onPress?: () => void;
  tone?: ButtonTone;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({pressed}) => [
        styles.base,
        styles[tone],
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}>
      <Text style={[styles.label, tone === 'ghost' && styles.ghostLabel]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 50,
    paddingHorizontal: 18,
    borderRadius: corner.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  solid: {backgroundColor: ink.accent, ...glow},
  ghost: {
    backgroundColor: ink.surface,
    borderWidth: 1,
    borderColor: ink.hairline,
  },
  danger: {backgroundColor: ink.danger},
  success: {backgroundColor: ink.success},
  label: {color: '#071018', fontWeight: '800', fontSize: 15},
  ghostLabel: {color: ink.primary},
  pressed: {opacity: 0.78},
  disabled: {opacity: 0.45},
});
