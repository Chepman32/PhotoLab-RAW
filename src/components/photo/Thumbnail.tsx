/**
 * Thumbnail Component
 * Photo thumbnail with selection state and rating overlay
 */

import React, {useState} from 'react';
import {Pressable, Image, View, Text, StyleSheet} from 'react-native';
import Animated, {useAnimatedStyle, withSpring} from 'react-native-reanimated';
import {Asset} from '@types';
import {lightTheme, spacing, LAYOUT} from '@theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ThumbnailProps {
  asset: Asset;
  selected: boolean;
  onPress: (asset: Asset) => void;
  onLongPress?: (asset: Asset) => void;
  size?: number;
}

export const Thumbnail: React.FC<ThumbnailProps> = ({
  asset,
  selected,
  onPress,
  onLongPress,
  size = LAYOUT.thumbnailSize,
}) => {
  const [pressed, setPressed] = useState(false);

  const animatedStyle = useAnimatedStyle(() => {
    const scale = pressed ? 0.95 : selected ? 0.92 : 1;
    return {
      transform: [{scale: withSpring(scale)}],
    };
  });

  return (
    <AnimatedPressable
      style={[styles.container, {width: size, height: size}, animatedStyle]}
      onPress={() => onPress(asset)}
      onLongPress={() => onLongPress?.(asset)}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      accessibilityRole="imagebutton"
      accessibilityLabel={`Photo ${asset.filename}, ${asset.rating} stars${
        asset.isFlagged ? ', flagged' : ''
      }`}>
      <Image
        source={{uri: asset.thumbnailUri}}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Selection overlay */}
      {selected && (
        <View style={styles.selectionOverlay}>
          <View style={styles.selectionIndicator}>
            <Text style={styles.checkmark}>✓</Text>
          </View>
        </View>
      )}

      {/* Rating & flag indicators */}
      <View style={styles.indicators}>
        {asset.isFlagged && (
          <View style={styles.flagBadge}>
            <Text style={styles.flagIcon}>⚑</Text>
          </View>
        )}
        {asset.rating > 0 && (
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>{'★'.repeat(asset.rating)}</Text>
          </View>
        )}
      </View>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: lightTheme.colors.surface,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  selectionOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 122, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectionIndicator: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: lightTheme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  indicators: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    gap: spacing.xs,
  },
  flagBadge: {
    backgroundColor: 'rgba(255, 59, 48, 0.9)',
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: 4,
  },
  flagIcon: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  ratingBadge: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: 4,
  },
  ratingText: {
    color: '#FFD700',
    fontSize: 10,
  },
});

export default Thumbnail;
