/**
 * ProgressBar Component
 * Animated progress indicator
 */

import React, {useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import {lightTheme, spacing} from '@theme';

interface ProgressBarProps {
  progress: number; // 0-100
  showLabel?: boolean;
  height?: number;
  color?: string;
  backgroundColor?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  showLabel = true,
  height = 8,
  color = lightTheme.colors.primary,
  backgroundColor = lightTheme.colors.surfaceVariant,
}) => {
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withSpring(Math.max(0, Math.min(100, progress)));
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: `${width.value}%`,
    };
  });

  return (
    <View style={styles.container}>
      {showLabel && (
        <Text style={styles.label}>{Math.round(progress)}%</Text>
      )}
      <View style={[styles.track, {height, backgroundColor}]}>
        <Animated.View
          style={[
            styles.fill,
            {height, backgroundColor: color},
            animatedStyle,
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    ...lightTheme.typography.caption1,
    color: lightTheme.colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
    textAlign: 'right',
  },
  track: {
    width: '100%',
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 4,
  },
});

export default ProgressBar;
