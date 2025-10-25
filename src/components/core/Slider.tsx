/**
 * Slider Component
 * Continuous slider for adjustments with gesture handling
 */

import React, {useCallback} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {PanGestureHandler, PanGestureHandlerGestureEvent} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  runOnJS,
} from 'react-native-reanimated';
import {lightTheme, spacing} from '@theme';

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  unit?: string;
  accessibilityLabel?: string;
}

export const Slider: React.FC<SliderProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  unit = '',
  accessibilityLabel,
}) => {
  const SLIDER_WIDTH = 300;
  const position = useSharedValue((value - min) / (max - min) * SLIDER_WIDTH);

  const updateValue = useCallback(
    (pos: number) => {
      const ratio = pos / SLIDER_WIDTH;
      let newValue = min + ratio * (max - min);
      newValue = Math.round(newValue / step) * step;
      newValue = Math.max(min, Math.min(max, newValue));
      onChange(newValue);
    },
    [min, max, step, onChange],
  );

  const gestureHandler = useAnimatedGestureHandler<PanGestureHandlerGestureEvent>({
    onStart: (_, ctx: any) => {
      ctx.startX = position.value;
    },
    onActive: (event, ctx: any) => {
      const newPosition = Math.max(0, Math.min(SLIDER_WIDTH, ctx.startX + event.translationX));
      position.value = newPosition;
      runOnJS(updateValue)(newPosition);
    },
  });

  const thumbStyle = useAnimatedStyle(() => {
    return {
      transform: [{translateX: position.value}],
    };
  });

  const fillStyle = useAnimatedStyle(() => {
    return {
      width: position.value,
    };
  });

  return (
    <View style={styles.container} accessible accessibilityLabel={accessibilityLabel || label}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>
          {value.toFixed(step < 1 ? 1 : 0)}
          {unit}
        </Text>
      </View>
      <View style={styles.sliderContainer}>
        <View style={styles.track}>
          <Animated.View style={[styles.fill, fillStyle]} />
        </View>
        <PanGestureHandler onGestureEvent={gestureHandler}>
          <Animated.View style={[styles.thumb, thumbStyle]} />
        </PanGestureHandler>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  label: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.text,
    fontWeight: '600',
  },
  value: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.primary,
    fontWeight: '600',
  },
  sliderContainer: {
    height: 44,
    justifyContent: 'center',
  },
  track: {
    height: 4,
    backgroundColor: lightTheme.colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: lightTheme.colors.primary,
  },
  thumb: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: lightTheme.colors.primary,
    ...lightTheme.shadows.medium,
    marginLeft: -12,
  },
});

export default Slider;
