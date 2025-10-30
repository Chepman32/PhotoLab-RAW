/**
 * Drawer Component
 * Bottom drawer with swipe-to-dismiss gesture
 */

import React from 'react';
import {Modal, View, Text, StyleSheet, Pressable, ScrollView, Dimensions} from 'react-native';
import {PanGestureHandler, PanGestureHandlerGestureEvent} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import {lightTheme, spacing, shadows} from '@theme';

const {height: SCREEN_HEIGHT} = Dimensions.get('window');

interface DrawerProps {
  visible: boolean;
  title?: string;
  children: React.ReactNode;
  onClose: () => void;
  snapPoints?: number[];
}

export const Drawer: React.FC<DrawerProps> = ({
  visible,
  title,
  children,
  onClose,
  snapPoints = [SCREEN_HEIGHT * 0.5, SCREEN_HEIGHT * 0.9],
}) => {
  const translateY = useSharedValue(0);

  const gestureHandler = useAnimatedGestureHandler<PanGestureHandlerGestureEvent>({
    onStart: (_, ctx: any) => {
      ctx.startY = translateY.value;
    },
    onActive: (event, ctx: any) => {
      const newY = ctx.startY + event.translationY;
      if (newY >= 0) {
        translateY.value = newY;
      }
    },
    onEnd: (event) => {
      if (event.translationY > 100 || event.velocityY > 500) {
        translateY.value = withSpring(SCREEN_HEIGHT);
        runOnJS(onClose)();
      } else {
        translateY.value = withSpring(0);
      }
    },
  });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{translateY: translateY.value}],
    };
  });

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      accessibilityViewIsModal>
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <PanGestureHandler onGestureEvent={gestureHandler}>
          <Animated.View style={[styles.container, animatedStyle]}>
            <View style={styles.handle} />
            {title && (
              <View style={styles.header}>
                <Text style={styles.title}>{title}</Text>
              </View>
            )}
            <ScrollView
              style={styles.content}
              contentContainerStyle={styles.contentContainer}
              showsVerticalScrollIndicator={false}>
              {children}
            </ScrollView>
          </Animated.View>
        </PanGestureHandler>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: lightTheme.colors.overlay,
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: lightTheme.colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
    ...shadows.large,
  },
  handle: {
    width: 36,
    height: 5,
    backgroundColor: lightTheme.colors.border,
    borderRadius: 3,
    alignSelf: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  header: {
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.colors.divider,
  },
  title: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.text,
    fontWeight: '700',
    textAlign: 'center',
  },
  content: {
    maxHeight: SCREEN_HEIGHT * 0.7,
  },
  contentContainer: {
    padding: spacing.md,
  },
});

export default Drawer;
