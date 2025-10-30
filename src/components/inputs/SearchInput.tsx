/**
 * SearchInput Component
 * Search input with clear button
 */

import React, {useState} from 'react';
import {TextInput, View, Text, StyleSheet, Pressable} from 'react-native';
import {lightTheme, spacing} from '@theme';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onClear?: () => void;
  autoFocus?: boolean;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
  onClear,
  autoFocus = false,
}) => {
  const [focused, setFocused] = useState(false);

  const handleClear = () => {
    onChange('');
    onClear?.();
  };

  return (
    <View style={[styles.container, focused && styles.containerFocused]}>
      <Text style={styles.searchIcon}>🔍</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={lightTheme.colors.textDisabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoFocus={autoFocus}
        returnKeyType="search"
        clearButtonMode="never"
        accessibilityLabel="Search input"
        accessibilityHint="Enter search term"
      />
      {value.length > 0 && (
        <Pressable
          style={styles.clearButton}
          onPress={handleClear}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Clear search">
          <View style={styles.clearIcon}>
            <Text style={styles.clearText}>✕</Text>
          </View>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: lightTheme.colors.border,
    paddingHorizontal: spacing.md,
    minHeight: 44,
    marginBottom: spacing.md,
  },
  containerFocused: {
    borderColor: lightTheme.colors.primary,
    borderWidth: 2,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: spacing.sm,
    opacity: 0.6,
  },
  input: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.text,
    flex: 1,
    paddingVertical: spacing.sm,
  },
  clearButton: {
    padding: spacing.xs,
  },
  clearIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: lightTheme.colors.textDisabled,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default SearchInput;
