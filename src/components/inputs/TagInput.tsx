/**
 * TagInput Component
 * Input for adding and removing tags
 */

import React, {useState} from 'react';
import {View, Text, TextInput, StyleSheet, Pressable, ScrollView} from 'react-native';
import {lightTheme, spacing} from '@theme';

interface TagInputProps {
  label?: string;
  tags: string[];
  onAddTag: (tag: string) => void;
  onRemoveTag: (tag: string) => void;
  placeholder?: string;
  maxTags?: number;
}

export const TagInput: React.FC<TagInputProps> = ({
  label,
  tags,
  onAddTag,
  onRemoveTag,
  placeholder = 'Add tag...',
  maxTags,
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !tags.includes(trimmed) && (!maxTags || tags.length < maxTags)) {
      onAddTag(trimmed);
      setInputValue('');
    }
  };

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputValue}
          onChangeText={setInputValue}
          placeholder={placeholder}
          placeholderTextColor={lightTheme.colors.textDisabled}
          onSubmitEditing={handleSubmit}
          returnKeyType="done"
          accessibilityLabel={label || 'Tag input'}
          accessibilityHint="Enter a tag and press return"
        />
        {inputValue.length > 0 && (
          <Pressable
            style={styles.addButton}
            onPress={handleSubmit}
            accessibilityRole="button"
            accessibilityLabel="Add tag">
            <Text style={styles.addButtonText}>Add</Text>
          </Pressable>
        )}
      </View>
      {tags.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tagsContainer}
          contentContainerStyle={styles.tagsContent}>
          {tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
              <Pressable
                style={styles.removeButton}
                onPress={() => onRemoveTag(tag)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={`Remove ${tag}`}>
                <Text style={styles.removeButtonText}>✕</Text>
              </Pressable>
            </View>
          ))}
        </ScrollView>
      )}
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
  input: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.text,
    flex: 1,
    paddingVertical: spacing.sm,
  },
  addButton: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: lightTheme.colors.primary,
    borderRadius: 8,
  },
  addButtonText: {
    ...lightTheme.typography.subheadline,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  tagsContainer: {
    marginTop: spacing.sm,
  },
  tagsContent: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: lightTheme.colors.primary + '20',
    borderRadius: 8,
    paddingLeft: spacing.sm,
    paddingRight: spacing.xs,
    paddingVertical: spacing.xs,
  },
  tagText: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.primary,
    fontWeight: '600',
    marginRight: spacing.xs,
  },
  removeButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: lightTheme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default TagInput;
