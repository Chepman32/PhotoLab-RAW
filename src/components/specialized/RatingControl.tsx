/**
 * RatingControl Component
 * Star rating control for photos
 */

import React from 'react';
import {View, Text, Pressable, StyleSheet} from 'react-native';
import {lightTheme, spacing} from '@theme';

interface RatingControlProps {
  rating: number;
  maxRating?: number;
  onChange: (rating: number) => void;
  size?: 'small' | 'medium' | 'large';
  readonly?: boolean;
}

export const RatingControl: React.FC<RatingControlProps> = ({
  rating,
  maxRating = 5,
  onChange,
  size = 'medium',
  readonly = false,
}) => {
  const starSize = {
    small: 16,
    medium: 24,
    large: 32,
  }[size];

  const handlePress = (value: number) => {
    if (!readonly) {
      onChange(value === rating ? 0 : value);
    }
  };

  return (
    <View style={styles.container} accessibilityRole="adjustable">
      {Array.from({length: maxRating}, (_, i) => i + 1).map((value) => (
        <Pressable
          key={value}
          onPress={() => handlePress(value)}
          disabled={readonly}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`${value} star${value > 1 ? 's' : ''}`}
          accessibilityState={{selected: value <= rating}}>
          <Text style={[styles.star, {fontSize: starSize}]}>
            {value <= rating ? '★' : '☆'}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    color: lightTheme.colors.warning,
    marginHorizontal: spacing.xs / 2,
  },
});

export default RatingControl;
