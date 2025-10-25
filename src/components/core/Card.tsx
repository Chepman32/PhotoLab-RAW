/**
 * Card Component
 * Elevated container with shadow and rounded corners
 */

import React from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import {lightTheme, spacing, shadows} from '@theme';

interface CardProps {
  children: React.ReactNode;
  elevation?: 'small' | 'medium' | 'large';
  padding?: keyof typeof spacing;
  style?: ViewStyle;
}

export const Card: React.FC<CardProps> = ({
  children,
  elevation = 'small',
  padding = 'md',
  style,
}) => {
  return (
    <View
      style={[
        styles.container,
        shadows[elevation],
        {padding: spacing[padding]},
        style,
      ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
  },
});

export default Card;
