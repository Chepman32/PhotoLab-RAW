/**
 * IconButton Component
 * Icon-only button variant for toolbars and compact layouts
 */

import React, {useState} from 'react';
import {Pressable, StyleSheet, ViewStyle} from 'react-native';
import Animated, {useAnimatedStyle, withSpring} from 'react-native-reanimated';
import {lightTheme, spacing} from '@theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface IconButtonProps {
  icon: React.ReactNode;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  accessibilityLabel: string;
  accessibilityHint?: string;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  onPress,
  variant = 'ghost',
  size = 'medium',
  disabled = false,
  accessibilityLabel,
  accessibilityHint,
}) => {
  const [pressed, setPressed] = useState(false);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: pressed && !disabled ? withSpring(0.92) : withSpring(1),
        },
      ],
    };
  });

  const containerStyle: ViewStyle[] = [
    styles.container,
    styles[`${variant}Container`],
    styles[`${size}Container`],
    disabled && styles.disabledContainer,
  ];

  return (
    <AnimatedPressable
      style={[containerStyle, animatedStyle]}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{disabled}}>
      {icon}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    minHeight: 44,
    minWidth: 44,
  },
  // Variants
  primaryContainer: {
    backgroundColor: lightTheme.colors.primary,
  },
  secondaryContainer: {
    backgroundColor: lightTheme.colors.secondary,
  },
  ghostContainer: {
    backgroundColor: 'transparent',
  },
  // Sizes
  smallContainer: {
    width: 32,
    height: 32,
  },
  mediumContainer: {
    width: 44,
    height: 44,
  },
  largeContainer: {
    width: 56,
    height: 56,
  },
  // States
  disabledContainer: {
    opacity: 0.4,
  },
});

export default IconButton;
