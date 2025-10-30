/**
 * AdjustmentPanel Component
 * Panel for photo adjustment controls
 */

import React from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import {lightTheme, spacing, shadows} from '@theme';
import {Slider} from '../core/Slider';

export interface AdjustmentConfig {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  key: string;
}

interface AdjustmentPanelProps {
  title: string;
  adjustments: AdjustmentConfig[];
  onAdjustmentChange: (key: string, value: number) => void;
  collapsed?: boolean;
}

export const AdjustmentPanel: React.FC<AdjustmentPanelProps> = ({
  title,
  adjustments,
  onAdjustmentChange,
  collapsed = false,
}) => {
  if (collapsed) {
    return (
      <View style={styles.collapsedContainer}>
        <Text style={styles.collapsedTitle}>{title}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {adjustments.map((adj) => (
          <Slider
            key={adj.key}
            label={adj.label}
            value={adj.value}
            min={adj.min}
            max={adj.max}
            step={adj.step}
            unit={adj.unit}
            onChange={(value) => onAdjustmentChange(adj.key, value)}
            accessibilityLabel={`${adj.label} slider`}
          />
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
    marginBottom: spacing.md,
  },
  title: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.text,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  scrollView: {
    maxHeight: 400,
  },
  collapsedContainer: {
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 12,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  collapsedTitle: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.textSecondary,
    fontWeight: '600',
  },
});

export default AdjustmentPanel;
