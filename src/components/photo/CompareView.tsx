/**
 * CompareView Component
 * Side-by-side or slider comparison of original vs edited
 */

import React, {useState} from 'react';
import {View, Image, StyleSheet, Dimensions, Pressable, Text} from 'react-native';
import {PanGestureHandler, PanGestureHandlerGestureEvent} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import {lightTheme, spacing} from '@theme';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

interface CompareViewProps {
  originalUri: string;
  editedUri: string;
  mode?: 'slider' | 'sideBySide';
  aspectRatio?: number;
}

export const CompareView: React.FC<CompareViewProps> = ({
  originalUri,
  editedUri,
  mode: initialMode = 'slider',
  aspectRatio = 3 / 2,
}) => {
  const [mode, setMode] = useState(initialMode);
  const sliderPosition = useSharedValue(SCREEN_WIDTH / 2);

  const gestureHandler = useAnimatedGestureHandler<PanGestureHandlerGestureEvent>({
    onStart: (_, ctx: any) => {
      ctx.startX = sliderPosition.value;
    },
    onActive: (event, ctx: any) => {
      const newPosition = Math.max(0, Math.min(SCREEN_WIDTH, ctx.startX + event.translationX));
      sliderPosition.value = newPosition;
    },
  });

  const maskStyle = useAnimatedStyle(() => {
    return {
      width: sliderPosition.value,
    };
  });

  const sliderHandleStyle = useAnimatedStyle(() => {
    return {
      transform: [{translateX: sliderPosition.value - 2}],
    };
  });

  const toggleMode = () => {
    setMode(mode === 'slider' ? 'sideBySide' : 'slider');
  };

  if (mode === 'sideBySide') {
    return (
      <View style={styles.container}>
        <Pressable style={styles.modeToggle} onPress={toggleMode}>
          <Text style={styles.modeToggleText}>Slider Mode</Text>
        </Pressable>
        <View style={styles.sideBySideContainer}>
          <View style={styles.halfView}>
            <Text style={styles.label}>Original</Text>
            <Image source={{uri: originalUri}} style={styles.halfImage} resizeMode="cover" />
          </View>
          <View style={styles.halfView}>
            <Text style={styles.label}>Edited</Text>
            <Image source={{uri: editedUri}} style={styles.halfImage} resizeMode="cover" />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable style={styles.modeToggle} onPress={toggleMode}>
        <Text style={styles.modeToggleText}>Side by Side</Text>
      </Pressable>
      <View style={[styles.sliderContainer, {aspectRatio}]}>
        {/* Edited (background) */}
        <Image
          source={{uri: editedUri}}
          style={styles.fullImage}
          resizeMode="cover"
          accessibilityLabel="Edited photo"
        />
        {/* Original (masked) */}
        <Animated.View style={[styles.maskContainer, maskStyle]}>
          <Image
            source={{uri: originalUri}}
            style={styles.fullImage}
            resizeMode="cover"
            accessibilityLabel="Original photo"
          />
        </Animated.View>
        {/* Slider handle */}
        <PanGestureHandler onGestureEvent={gestureHandler}>
          <Animated.View style={[styles.sliderHandle, sliderHandleStyle]} />
        </PanGestureHandler>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  modeToggle: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    zIndex: 10,
    backgroundColor: lightTheme.colors.overlay,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  modeToggleText: {
    ...lightTheme.typography.subheadline,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  sliderContainer: {
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  fullImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  maskContainer: {
    height: '100%',
    overflow: 'hidden',
  },
  sliderHandle: {
    position: 'absolute',
    width: 4,
    height: '100%',
    backgroundColor: '#FFFFFF',
    ...lightTheme.shadows.medium,
  },
  sideBySideContainer: {
    flexDirection: 'row',
    width: '100%',
  },
  halfView: {
    flex: 1,
    position: 'relative',
  },
  halfImage: {
    width: '100%',
    aspectRatio: 3 / 2,
  },
  label: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    zIndex: 1,
    backgroundColor: lightTheme.colors.overlay,
    color: '#FFFFFF',
    ...lightTheme.typography.caption1,
    fontWeight: '600',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 6,
  },
});

export default CompareView;
