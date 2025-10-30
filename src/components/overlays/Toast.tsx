/**
 * Toast Component
 * Temporary notification message
 */

import React, {useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  runOnJS,
} from 'react-native-reanimated';
import {lightTheme, spacing, shadows} from '@theme';

export type ToastType = 'info' | 'success' | 'warning' | 'error';

interface ToastProps {
  visible: boolean;
  message: string;
  type?: ToastType;
  duration?: number;
  onDismiss?: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  visible,
  message,
  type = 'info',
  duration = 3000,
  onDismiss,
}) => {
  const translateY = useSharedValue(-100);

  useEffect(() => {
    if (visible) {
      translateY.value = withSpring(0);
      if (duration > 0 && onDismiss) {
        translateY.value = withDelay(
          duration,
          withSpring(-100, {}, () => {
            runOnJS(onDismiss)();
          })
        );
      }
    } else {
      translateY.value = withSpring(-100);
    }
  }, [visible, duration, onDismiss]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{translateY: translateY.value}],
    };
  });

  const getTypeColor = () => {
    switch (type) {
      case 'success':
        return lightTheme.colors.success;
      case 'warning':
        return lightTheme.colors.warning;
      case 'error':
        return lightTheme.colors.error;
      default:
        return lightTheme.colors.info;
    }
  };

  const getTypeIcon = () => {
    switch (type) {
      case 'success':
        return '✓';
      case 'warning':
        return '⚠';
      case 'error':
        return '✕';
      default:
        return 'ℹ';
    }
  };

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <View style={[styles.toast, {borderLeftColor: getTypeColor()}]}>
        <View style={[styles.iconContainer, {backgroundColor: getTypeColor()}]}>
          <Text style={styles.icon}>{getTypeIcon()}</Text>
        </View>
        <Text style={styles.message} numberOfLines={2}>
          {message}
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: spacing.md,
    right: spacing.md,
    zIndex: 9999,
    alignItems: 'center',
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    borderLeftWidth: 4,
    ...shadows.large,
    width: '100%',
  },
  iconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  icon: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  message: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.text,
    flex: 1,
  },
});

export default Toast;
