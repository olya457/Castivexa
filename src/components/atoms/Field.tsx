import React, {PropsWithChildren} from 'react';
import {StyleSheet, Text, TextInput, TextInputProps} from 'react-native';
import {corner, ink} from '../../theme/tokens';

export function Field(props: TextInputProps) {
  return (
    <TextInput
      placeholderTextColor="#69879A"
      {...props}
      style={[styles.input, props.multiline && styles.multiline, props.style]}
    />
  );
}

export function FieldLabel({children}: PropsWithChildren) {
  return <Text style={styles.label}>{children}</Text>;
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: ink.surface,
    borderWidth: 1,
    borderColor: ink.hairline,
    borderRadius: corner.sm,
    minHeight: 48,
    paddingHorizontal: 14,
    color: ink.primary,
    fontSize: 15,
  },
  multiline: {height: 96, textAlignVertical: 'top', paddingTop: 13},
  label: {
    color: ink.secondary,
    fontWeight: '700',
    fontSize: 12,
    marginBottom: 7,
    marginTop: 14,
  },
});
