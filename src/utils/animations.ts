/**
 * PhotoLab RAW - Animation Utilities
 * Reanimated hooks and helpers for consistent animations
 */

import {useSharedValue, useAnimatedStyle, withSpring, withTiming, Easing} from 'react-native-reanimated';
import {SpringConfig, TimingConfig} from '@types';
import {ANIMATION_CONFIGS} from '@theme';

// ============================================================================
// Reanimated Worklets
// ============================================================================

/**
 * Press scale spring animation (0.96 scale)
 * Trigger: onPressIn/onPressOut
 */
export const usePressScaleSpring = (isPressed: boolean) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    scale.value = isPressed
      ? withSpring(0.96, {stiffness: 240, damping: 18})
      : withSpring(1, {stiffness: 240, damping: 18});

    return {
      transform: [{scale: scale.value}],
    };
  });

  return animatedStyle;
};

/**
 * Focus transition animation (fade + scale)
 * Trigger: component mount/focus
 */
export const useFocusTransition = (isFocused: boolean) => {
  const opacity = useSharedValue(isFocused ? 1 : 0);
  const scale = useSharedValue(isFocused ? 1 : 0.9);

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    opacity.value = isFocused
      ? withTiming(1, {duration: 260, easing: Easing.out(Easing.cubic)})
      : withTiming(0, {duration: 220, easing: Easing.in(Easing.cubic)});

    scale.value = isFocused
      ? withSpring(1, {stiffness: 240, damping: 18})
      : withSpring(0.9, {stiffness: 240, damping: 18});

    return {
      opacity: opacity.value,
      transform: [{scale: scale.value}],
    };
  });

  return animatedStyle;
};

/**
 * Dismiss swipe animation (translateY + opacity)
 * Trigger: swipe gesture or dismiss action
 */
export const useDismissSwipe = (translationY: number) => {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    translateY.value = translationY;
    opacity.value = Math.max(0, 1 - Math.abs(translationY) / 300);

    return {
      transform: [{translateY: translateY.value}],
      opacity: opacity.value,
    };
  });

  return animatedStyle;
};

/**
 * Reveal fling animation (slide in from bottom)
 * Trigger: component mount or reveal action
 */
export const useRevealFling = (isRevealed: boolean) => {
  const translateY = useSharedValue(isRevealed ? 0 : 100);
  const opacity = useSharedValue(isRevealed ? 1 : 0);

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    translateY.value = isRevealed
      ? withSpring(0, {stiffness: 320, damping: 14})
      : withTiming(100, {duration: 220, easing: Easing.in(Easing.cubic)});

    opacity.value = isRevealed
      ? withTiming(1, {duration: 260, easing: Easing.out(Easing.cubic)})
      : withTiming(0, {duration: 220, easing: Easing.in(Easing.cubic)});

    return {
      transform: [{translateY: translateY.value}],
      opacity: opacity.value,
    };
  });

  return animatedStyle;
};

/**
 * Hover scale animation (1.06 scale)
 * Trigger: onHoverIn/onHoverOut
 */
export const useHoverScale = (isHovered: boolean) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    scale.value = isHovered
      ? withSpring(1.06, {stiffness: 240, damping: 18})
      : withSpring(1, {stiffness: 240, damping: 18});

    return {
      transform: [{scale: scale.value}],
    };
  });

  return animatedStyle;
};

/**
 * Lift animation (scale + translateY for elevation effect)
 * Trigger: long press or drag start
 */
export const useLiftAnimation = (isLifted: boolean) => {
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    scale.value = isLifted
      ? withSpring(1.06, {stiffness: 240, damping: 18})
      : withSpring(1, {stiffness: 240, damping: 18});

    translateY.value = isLifted
      ? withSpring(-8, {stiffness: 240, damping: 18})
      : withSpring(0, {stiffness: 240, damping: 18});

    return {
      transform: [{scale: scale.value}, {translateY: translateY.value}],
    };
  });

  return animatedStyle;
};

/**
 * Rotate animation (smooth rotation)
 * Trigger: any rotation interaction
 */
export const useRotateAnimation = (angle: number) => {
  const rotation = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    rotation.value = withTiming(angle, {
      duration: 260,
      easing: Easing.out(Easing.cubic),
    });

    return {
      transform: [{rotate: `${rotation.value}deg`}],
    };
  });

  return animatedStyle;
};

/**
 * Fade animation (opacity only)
 * Trigger: any fade in/out
 */
export const useFadeAnimation = (isVisible: boolean) => {
  const opacity = useSharedValue(isVisible ? 1 : 0);

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    opacity.value = isVisible
      ? withTiming(1, {duration: 260, easing: Easing.out(Easing.cubic)})
      : withTiming(0, {duration: 220, easing: Easing.in(Easing.cubic)});

    return {
      opacity: opacity.value,
    };
  });

  return animatedStyle;
};

/**
 * Card morph animation (scale + borderRadius for card expansion)
 * Trigger: card press or expansion
 */
export const useCardMorph = (isExpanded: boolean) => {
  const scale = useSharedValue(1);
  const borderRadius = useSharedValue(12);

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    scale.value = isExpanded
      ? withSpring(1.05, {stiffness: 240, damping: 18})
      : withSpring(1, {stiffness: 240, damping: 18});

    borderRadius.value = isExpanded
      ? withTiming(24, {duration: 260, easing: Easing.out(Easing.cubic)})
      : withTiming(12, {duration: 260, easing: Easing.out(Easing.cubic)});

    return {
      transform: [{scale: scale.value}],
      borderRadius: borderRadius.value,
    };
  });

  return animatedStyle;
};

/**
 * Parallax effect (subtle translateY based on scroll)
 * Trigger: scroll gesture
 */
export const useParallax = (scrollY: number, factor: number = 0.5) => {
  const translateY = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    translateY.value = scrollY * factor;

    return {
      transform: [{translateY: translateY.value}],
    };
  });

  return animatedStyle;
};

// ============================================================================
// Generic Animation Helpers
// ============================================================================

/**
 * Create spring animation with preset config
 */
export const createSpring = (
  value: number,
  config: 'gentle' | 'default' | 'snappy' = 'default',
) => {
  const springConfig = ANIMATION_CONFIGS.spring[config];
  return withSpring(value, springConfig);
};

/**
 * Create timing animation with preset config
 */
export const createTiming = (
  value: number,
  config: 'fast' | 'default' | 'slow' = 'default',
  easing: keyof typeof Easing = 'cubic',
) => {
  const timingConfig = ANIMATION_CONFIGS.timing[config];
  return withTiming(value, {
    ...timingConfig,
    easing: Easing.out(Easing[easing]),
  });
};

/**
 * Interpolate value between ranges
 */
export const interpolate = (
  value: number,
  inputRange: [number, number],
  outputRange: [number, number],
  clamp: boolean = true,
) => {
  'worklet';
  const [inputMin, inputMax] = inputRange;
  const [outputMin, outputMax] = outputRange;

  const ratio = (value - inputMin) / (inputMax - inputMin);
  let result = outputMin + ratio * (outputMax - outputMin);

  if (clamp) {
    if (outputMin < outputMax) {
      result = Math.max(outputMin, Math.min(outputMax, result));
    } else {
      result = Math.max(outputMax, Math.min(outputMin, result));
    }
  }

  return result;
};

/**
 * Stagger animation delays for sequential reveals
 */
export const getStaggerDelay = (index: number, baseDelay: number = 50): number => {
  return index * baseDelay;
};

// ============================================================================
// Motion Specs (from SDD)
// ============================================================================

/**
 * Motion 1-1: Generic gesture-triggered animation
 * Duration: 220-360ms with spring physics
 */
export const MOTION_1_1 = {
  spring: {stiffness: 240, damping: 18},
  timing: {duration: 260, easing: 'cubic'},
  transforms: {
    scale: {from: 1, to: 1.06},
    translateY: {from: 0, to: -8},
    opacity: {from: 0.75, to: 1},
  },
};

/**
 * Apply Motion 1-1 specification
 */
export const useMotion_1_1 = (isActive: boolean) => {
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(0.75);

  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    scale.value = isActive
      ? withSpring(1.06, {stiffness: 240, damping: 18})
      : withSpring(1, {stiffness: 240, damping: 18});

    translateY.value = isActive
      ? withSpring(-8, {stiffness: 240, damping: 18})
      : withSpring(0, {stiffness: 240, damping: 18});

    opacity.value = isActive
      ? withTiming(1, {duration: 260, easing: Easing.out(Easing.cubic)})
      : withTiming(0.75, {duration: 260, easing: Easing.out(Easing.cubic)});

    return {
      transform: [{scale: scale.value}, {translateY: translateY.value}],
      opacity: opacity.value,
    };
  });

  return animatedStyle;
};

export default {
  usePressScaleSpring,
  useFocusTransition,
  useDismissSwipe,
  useRevealFling,
  useHoverScale,
  useLiftAnimation,
  useRotateAnimation,
  useFadeAnimation,
  useCardMorph,
  useParallax,
  useMotion_1_1,
};
