/**
 * BatchSelectToolbar Component
 * Toolbar for batch operations on selected photos
 */

import React from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import {lightTheme, spacing, shadows} from '@theme';
import {Button} from '../core/Button';

interface BatchSelectToolbarProps {
  selectedCount: number;
  onCancel: () => void;
  onSelectAll?: () => void;
  onExport?: () => void;
  onDelete?: () => void;
  onRate?: () => void;
  onFlag?: () => void;
}

export const BatchSelectToolbar: React.FC<BatchSelectToolbarProps> = ({
  selectedCount,
  onCancel,
  onSelectAll,
  onExport,
  onDelete,
  onRate,
  onFlag,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onCancel} hitSlop={8}>
          <Text style={styles.cancelText}>Cancel</Text>
        </Pressable>
        <Text style={styles.title}>
          {selectedCount} {selectedCount === 1 ? 'item' : 'items'} selected
        </Text>
        {onSelectAll && (
          <Pressable onPress={onSelectAll} hitSlop={8}>
            <Text style={styles.selectAllText}>Select All</Text>
          </Pressable>
        )}
      </View>
      <View style={styles.actions}>
        {onRate && (
          <Pressable
            style={styles.action}
            onPress={onRate}
            disabled={selectedCount === 0}
            accessibilityRole="button"
            accessibilityLabel="Rate selected photos">
            <Text style={styles.actionIcon}>⭐</Text>
            <Text style={styles.actionLabel}>Rate</Text>
          </Pressable>
        )}
        {onFlag && (
          <Pressable
            style={styles.action}
            onPress={onFlag}
            disabled={selectedCount === 0}
            accessibilityRole="button"
            accessibilityLabel="Flag selected photos">
            <Text style={styles.actionIcon}>🚩</Text>
            <Text style={styles.actionLabel}>Flag</Text>
          </Pressable>
        )}
        {onExport && (
          <Pressable
            style={styles.action}
            onPress={onExport}
            disabled={selectedCount === 0}
            accessibilityRole="button"
            accessibilityLabel="Export selected photos">
            <Text style={styles.actionIcon}>↗</Text>
            <Text style={styles.actionLabel}>Export</Text>
          </Pressable>
        )}
        {onDelete && (
          <Pressable
            style={styles.action}
            onPress={onDelete}
            disabled={selectedCount === 0}
            accessibilityRole="button"
            accessibilityLabel="Delete selected photos">
            <Text style={[styles.actionIcon, styles.deleteIcon]}>🗑</Text>
            <Text style={[styles.actionLabel, styles.deleteLabel]}>Delete</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: lightTheme.colors.divider,
    ...shadows.large,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.colors.divider,
  },
  cancelText: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.primary,
    fontWeight: '600',
  },
  title: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.text,
    fontWeight: '600',
  },
  selectAllText: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.primary,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.md,
  },
  action: {
    alignItems: 'center',
    padding: spacing.sm,
  },
  actionIcon: {
    fontSize: 28,
    marginBottom: spacing.xs,
  },
  actionLabel: {
    ...lightTheme.typography.caption1,
    color: lightTheme.colors.text,
    fontWeight: '600',
  },
  deleteIcon: {
    opacity: 0.8,
  },
  deleteLabel: {
    color: lightTheme.colors.error,
  },
});

export default BatchSelectToolbar;
