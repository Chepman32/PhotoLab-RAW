/**
 * Presets Screen
 * Browse and manage editing presets
 */

import React, {useEffect} from 'react';
import {View, FlatList, Text, StyleSheet, SafeAreaView, Image} from 'react-native';
import {Card, Button} from '@components';
import {usePresetsStore, useDevelopStore} from '@store';
import {lightTheme, spacing} from '@theme';
import {Preset} from '@types';

export const PresetsScreen: React.FC<{navigation: any}> = ({navigation}) => {
  const {presets, selectedPresetId, loadPresets, selectPreset, deletePreset} = usePresetsStore();
  const {applyPreset} = useDevelopStore();

  useEffect(() => {
    loadPresets();
  }, []);

  const renderPreset = ({item}: {item: Preset}) => (
    <Card elevation="small" padding="md" style={styles.presetCard}>
      {item.thumbnailUri && (
        <Image source={{uri: item.thumbnailUri}} style={styles.presetThumbnail} />
      )}
      <View style={styles.presetInfo}>
        <Text style={styles.presetName}>{item.name}</Text>
        {item.isBuiltIn && <Text style={styles.builtInBadge}>Built-in</Text>}
      </View>
      <View style={styles.presetActions}>
        <Button
          title="Apply"
          onPress={() => {
            applyPreset(item.id);
            selectPreset(item.id);
          }}
          size="small"
          variant={selectedPresetId === item.id ? 'primary' : 'outline'}
        />
        {!item.isBuiltIn && (
          <Button
            title="Delete"
            onPress={() => deletePreset(item.id)}
            size="small"
            variant="ghost"
          />
        )}
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Presets</Text>
        <Button
          title="+ Create"
          onPress={() => {}}
          size="small"
          variant="primary"
        />
      </View>

      <FlatList
        data={presets}
        renderItem={renderPreset}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.colors.divider,
  },
  title: {
    ...lightTheme.typography.largeTitle,
    color: lightTheme.colors.text,
  },
  list: {
    padding: spacing.md,
  },
  presetCard: {
    marginBottom: spacing.md,
  },
  presetThumbnail: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: spacing.sm,
  },
  presetInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  presetName: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.text,
  },
  builtInBadge: {
    ...lightTheme.typography.caption1,
    color: lightTheme.colors.textSecondary,
    backgroundColor: lightTheme.colors.surfaceVariant,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 4,
  },
  presetActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
});

export default PresetsScreen;
