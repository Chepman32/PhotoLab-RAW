/**
 * ZoomableImage Component
 * Image viewer with pinch-to-zoom and pan gestures
 */

import React from 'react';
import {Image, StyleSheet, Dimensions} from 'react-native';
import {GestureDetector, Gesture} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

interface ZoomableImageProps {
  uri: string;
  minZoom?: number;
  maxZoom?: number;
  doubleTapZoom?: number;
}

export const ZoomableImage: React.FC<ZoomableImageProps> = ({
  uri,
  minZoom = 1,
  maxZoom = 4,
  doubleTapZoom = 2,
}) => {
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      const newScale = savedScale.value * event.scale;
      scale.value = Math.max(minZoom, Math.min(maxZoom, newScale));
    })
    .onEnd(() => {
      savedScale.value = scale.value;
      if (scale.value < minZoom) {
        scale.value = withSpring(minZoom);
        savedScale.value = minZoom;
      } else if (scale.value > maxZoom) {
        scale.value = withSpring(maxZoom);
        savedScale.value = maxZoom;
      }
    });

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      if (scale.value > 1) {
        translateX.value = savedTranslateX.value + event.translationX;
        translateY.value = savedTranslateY.value + event.translationY;
      }
    })
    .onEnd(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    });

  const doubleTapGesture = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      if (scale.value > minZoom) {
        scale.value = withSpring(minZoom);
        savedScale.value = minZoom;
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
        savedTranslateX.value = 0;
        savedTranslateY.value = 0;
      } else {
        scale.value = withSpring(doubleTapZoom);
        savedScale.value = doubleTapZoom;
      }
    });

  const composed = Gesture.Simultaneous(
    Gesture.Race(doubleTapGesture, pinchGesture),
    panGesture
  );

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {translateX: translateX.value},
        {translateY: translateY.value},
        {scale: scale.value},
      ],
    };
  });

  return (
    <GestureDetector gesture={composed}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <Image
          source={{uri}}
          style={styles.image}
          resizeMode="contain"
          accessibilityRole="image"
          accessibilityLabel="Zoomable photo"
          accessibilityHint="Pinch to zoom, double tap to reset, drag to pan"
        />
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
});

export default ZoomableImage;
