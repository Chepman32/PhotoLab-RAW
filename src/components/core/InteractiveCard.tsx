/**
 * InteractiveCard Component
 * Pressable card with scale animation and feedback
 */

import React, {useState} from 'react';
import {Pressable, StyleSheet, ViewStyle} from 'react-native';
import Animated, {useAnimatedStyle, withSpring} from 'react-native-reanimated';
import {lightTheme, spacing, shadows} from '@theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface InteractiveCardProps {
  children: React.ReactNode;
  onPress: () => void;
  onLongPress?: () => void;
  elevation?: 'small' | 'medium' | 'large';
  padding?: keyof typeof spacing;
  style?: ViewStyle;
  disabled?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  children,
  onPress,
  onLongPress,
  elevation = 'small',
  padding = 'md',
  style,
  disabled = false,
  accessibilityLabel,
  accessibilityHint,
}) => {
  const [pressed, setPressed] = useState(false);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: pressed && !disabled ? withSpring(0.98) : withSpring(1),
        },
      ],
    };
  });

  return (
    <AnimatedPressable
      style={[
        styles.container,
        shadows[elevation],
        {padding: spacing[padding]},
        animatedStyle,
        style,
      ]}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{disabled}}>
      {children}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
  },
});

export default InteractiveCard;
