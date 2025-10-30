/**
 * TextInput Component
 * Text input field with label and validation support
 */

import React, {useState} from 'react';
import {TextInput as RNTextInput, View, Text, StyleSheet, TextInputProps as RNTextInputProps} from 'react-native';
import {lightTheme, spacing} from '@theme';

interface TextInputProps extends Omit<RNTextInputProps, 'style'> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  ...props
}) => {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[
        styles.inputContainer,
        focused && styles.inputContainerFocused,
        error && styles.inputContainerError,
      ]}>
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        <RNTextInput
          style={[styles.input, leftIcon && styles.inputWithLeftIcon, rightIcon && styles.inputWithRightIcon]}
          placeholderTextColor={lightTheme.colors.textDisabled}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        />
        {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
      {helperText && !error && <Text style={styles.helperText}>{helperText}</Text>}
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
    paddingHorizontal: spacing.md,
    minHeight: 44,
  },
  inputContainerFocused: {
    borderColor: lightTheme.colors.primary,
    borderWidth: 2,
  },
  inputContainerError: {
    borderColor: lightTheme.colors.error,
  },
  input: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.text,
    flex: 1,
    paddingVertical: spacing.sm,
  },
  inputWithLeftIcon: {
    marginLeft: spacing.sm,
  },
  inputWithRightIcon: {
    marginRight: spacing.sm,
  },
  leftIcon: {
    marginRight: spacing.xs,
  },
  rightIcon: {
    marginLeft: spacing.xs,
  },
  errorText: {
    ...lightTheme.typography.caption1,
    color: lightTheme.colors.error,
    marginTop: spacing.xs,
  },
  helperText: {
    ...lightTheme.typography.caption1,
    color: lightTheme.colors.textSecondary,
    marginTop: spacing.xs,
  },
});

export default TextInput;
