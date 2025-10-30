/**
 * MetadataPanel Component
 * Display photo EXIF metadata
 */

import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {lightTheme, spacing, shadows} from '@theme';

export interface MetadataGroup {
  title: string;
  items: {
    label: string;
    value: string | number;
  }[];
}

interface MetadataPanelProps {
  groups: MetadataGroup[];
}

export const MetadataPanel: React.FC<MetadataPanelProps> = ({groups}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>Photo Information</Text>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {groups.map((group, groupIndex) => (
          <View key={groupIndex} style={styles.group}>
            <Text style={styles.groupTitle}>{group.title}</Text>
            {group.items.map((item, itemIndex) => (
              <View key={itemIndex} style={styles.row}>
                <Text style={styles.label}>{item.label}</Text>
                <Text style={styles.value} numberOfLines={2}>
                  {item.value}
                </Text>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    ...shadows.small,
    maxHeight: 500,
  },
  mainTitle: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.text,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  scrollView: {
    width: '100%',
  },
  group: {
    marginBottom: spacing.lg,
  },
  groupTitle: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.primary,
    fontWeight: '700',
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  label: {
    ...lightTheme.typography.caption1,
    color: lightTheme.colors.textSecondary,
    flex: 1,
  },
  value: {
    ...lightTheme.typography.caption1,
    color: lightTheme.colors.text,
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
  },
});

export default MetadataPanel;
