/**
 * Button Component
 * Accessible, animated button with multiple variants
 */

import React, {useState} from 'react';
import {Pressable, Text, StyleSheet, ViewStyle, TextStyle} from 'react-native';
import Animated, {useAnimatedStyle, withSpring} from 'react-native-reanimated';
import {lightTheme, spacing} from '@theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  fullWidth = false,
  icon,
  accessibilityLabel,
  accessibilityHint,
}) => {
  const [pressed, setPressed] = useState(false);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: pressed && !disabled ? withSpring(0.96) : withSpring(1),
        },
      ],
    };
  });

  const containerStyle: ViewStyle[] = [
    styles.container,
    styles[`${variant}Container`],
    styles[`${size}Container`],
    fullWidth && styles.fullWidth,
    disabled && styles.disabledContainer,
  ];

  const textStyle: TextStyle[] = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    disabled && styles.disabledText,
  ];

  return (
    <AnimatedPressable
      style={[containerStyle, animatedStyle]}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{disabled}}>
      {icon}
      <Text style={textStyle}>{title}</Text>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    minHeight: 44,
  },
  // Variants
  primaryContainer: {
    backgroundColor: lightTheme.colors.primary,
  },
  secondaryContainer: {
    backgroundColor: lightTheme.colors.secondary,
  },
  outlineContainer: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: lightTheme.colors.primary,
  },
  ghostContainer: {
    backgroundColor: 'transparent',
  },
  // Sizes
  smallContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  mediumContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  largeContainer: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  // Text styles
  text: {
    fontFamily: lightTheme.typography.headline.fontFamily,
    fontWeight: '600',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  secondaryText: {
    color: '#FFFFFF',
  },
  outlineText: {
    color: lightTheme.colors.primary,
  },
  ghostText: {
    color: lightTheme.colors.primary,
  },
  smallText: {
    fontSize: 14,
  },
  mediumText: {
    fontSize: 16,
  },
  largeText: {
    fontSize: 18,
  },
  // States
  fullWidth: {
    width: '100%',
  },
  disabledContainer: {
    opacity: 0.4,
  },
  disabledText: {
    opacity: 0.6,
  },
});

export default Button;
