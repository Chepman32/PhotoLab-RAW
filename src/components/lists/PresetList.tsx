/**
 * PresetList Component
 * List of editing presets with preview thumbnails
 */

import React from 'react';
import {FlatList, View, Text, Pressable, StyleSheet, Image} from 'react-native';
import {lightTheme, spacing, shadows} from '@theme';

export interface Preset {
  id: string;
  name: string;
  description?: string;
  thumbnailUri?: string;
  isBuiltIn?: boolean;
}

interface PresetListProps {
  presets: Preset[];
  selectedPresetId?: string;
  onPresetPress: (preset: Preset) => void;
  onPresetLongPress?: (preset: Preset) => void;
}

export const PresetList: React.FC<PresetListProps> = ({
  presets,
  selectedPresetId,
  onPresetPress,
  onPresetLongPress,
}) => {
  const renderItem = ({item}: {item: Preset}) => {
    const isSelected = item.id === selectedPresetId;

    return (
      <Pressable
        style={[styles.item, isSelected && styles.itemSelected]}
        onPress={() => onPresetPress(item)}
        onLongPress={() => onPresetLongPress?.(item)}
        accessibilityRole="button"
        accessibilityLabel={`${item.name} preset`}
        accessibilityHint={item.description}>
        {item.thumbnailUri && (
          <Image
            source={{uri: item.thumbnailUri}}
            style={styles.thumbnail}
            resizeMode="cover"
          />
        )}
        <View style={styles.content}>
          <Text style={[styles.name, isSelected && styles.nameSelected]}>
            {item.name}
          </Text>
          {item.description && (
            <Text style={styles.description} numberOfLines={2}>
              {item.description}
            </Text>
          )}
          {item.isBuiltIn && (
            <Text style={styles.badge}>Built-in</Text>
          )}
        </View>
      </Pressable>
    );
  };

  return (
    <FlatList
      data={presets}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    padding: spacing.md,
  },
  item: {
    flexDirection: 'row',
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.small,
  },
  itemSelected: {
    borderWidth: 2,
    borderColor: lightTheme.colors.primary,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.text,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  nameSelected: {
    color: lightTheme.colors.primary,
  },
  description: {
    ...lightTheme.typography.caption1,
    color: lightTheme.colors.textSecondary,
    marginBottom: spacing.xs,
  },
  badge: {
    ...lightTheme.typography.caption2,
    color: lightTheme.colors.primary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});

export default PresetList;
