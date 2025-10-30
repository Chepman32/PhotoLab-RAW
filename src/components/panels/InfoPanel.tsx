/**
 * InfoPanel Component
 * Display information in key-value pairs
 */

import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {lightTheme, spacing, shadows} from '@theme';

export interface InfoItem {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
}

interface InfoPanelProps {
  title?: string;
  items: InfoItem[];
  maxHeight?: number;
}

export const InfoPanel: React.FC<InfoPanelProps> = ({
  title,
  items,
  maxHeight = 300,
}) => {
  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}
      <ScrollView
        style={[styles.scrollView, {maxHeight}]}
        showsVerticalScrollIndicator={false}>
        {items.map((item, index) => (
          <View
            key={index}
            style={[styles.row, index === items.length - 1 && styles.lastRow]}>
            <View style={styles.labelContainer}>
              {item.icon}
              <Text style={[styles.label, item.icon && styles.labelWithIcon]}>
                {item.label}
              </Text>
            </View>
            <Text style={styles.value}>{item.value}</Text>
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
  },
  title: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.text,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  scrollView: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.colors.divider,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  label: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.textSecondary,
  },
  labelWithIcon: {
    marginLeft: spacing.sm,
  },
  value: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.text,
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
  },
});

export default InfoPanel;
