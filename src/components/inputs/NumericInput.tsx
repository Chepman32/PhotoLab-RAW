/**
 * NumericInput Component
 * Numeric input with stepper buttons
 */

import React from 'react';
import {View, Text, TextInput, StyleSheet, Pressable} from 'react-native';
import {lightTheme, spacing} from '@theme';

interface NumericInputProps {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  disabled?: boolean;
}

export const NumericInput: React.FC<NumericInputProps> = ({
  label,
  value,
  onChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  unit = '',
  disabled = false,
}) => {
  const increment = () => {
    const newValue = Math.min(max, value + step);
    onChange(newValue);
  };

  const decrement = () => {
    const newValue = Math.max(min, value - step);
    onChange(newValue);
  };

  const handleTextChange = (text: string) => {
    const numValue = parseFloat(text);
    if (!isNaN(numValue)) {
      onChange(Math.max(min, Math.min(max, numValue)));
    }
  };

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputContainer}>
        <Pressable
          style={[styles.button, disabled && styles.buttonDisabled]}
          onPress={decrement}
          disabled={disabled || value <= min}
          accessibilityRole="button"
          accessibilityLabel="Decrease value">
          <Text style={styles.buttonText}>−</Text>
        </Pressable>
        <TextInput
          style={styles.input}
          value={`${value}${unit}`}
          onChangeText={handleTextChange}
          keyboardType="numeric"
          editable={!disabled}
          selectTextOnFocus
          accessibilityLabel={label}
          accessibilityValue={{text: `${value} ${unit}`}}
        />
        <Pressable
          style={[styles.button, disabled && styles.buttonDisabled]}
          onPress={increment}
          disabled={disabled || value >= max}
          accessibilityRole="button"
          accessibilityLabel="Increase value">
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.text,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: lightTheme.colors.border,
    overflow: 'hidden',
  },
  button: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: lightTheme.colors.surfaceVariant,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    ...lightTheme.typography.title2,
    color: lightTheme.colors.primary,
    fontWeight: '600',
  },
  input: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.text,
    flex: 1,
    textAlign: 'center',
    paddingVertical: spacing.sm,
    fontWeight: '600',
  },
});

export default NumericInput;
