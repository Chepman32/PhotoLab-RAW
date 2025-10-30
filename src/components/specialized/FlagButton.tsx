/**
 * FlagButton Component
 * Button to flag/unflag photos
 */

import React from 'react';
import {Pressable, Text, StyleSheet} from 'react-native';
import Animated, {useAnimatedStyle, withSpring} from 'react-native-reanimated';
import {lightTheme} from '@theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface FlagButtonProps {
  flagged: boolean;
  onToggle: () => void;
  size?: 'small' | 'medium' | 'large';
}

export const FlagButton: React.FC<FlagButtonProps> = ({
  flagged,
  onToggle,
  size = 'medium',
}) => {
  const flagSize = {
    small: 16,
    medium: 24,
    large: 32,
  }[size];

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: withSpring(flagged ? 1.1 : 1),
        },
      ],
    };
  });

  return (
    <AnimatedPressable
      style={[styles.container, animatedStyle]}
      onPress={onToggle}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={flagged ? 'Unflag photo' : 'Flag photo'}
      accessibilityState={{selected: flagged}}>
      <Text style={[styles.flag, {fontSize: flagSize}]}>
        {flagged ? '🚩' : '⚐'}
      </Text>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 4,
  },
  flag: {
    color: lightTheme.colors.warning,
  },
});

export default FlagButton;
