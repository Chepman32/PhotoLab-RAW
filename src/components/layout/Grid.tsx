/**
 * Grid Component
 * Responsive grid layout
 */

import React from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import {spacing} from '@theme';

interface GridProps {
  children: React.ReactNode;
  columns?: number;
  gap?: keyof typeof spacing;
  style?: ViewStyle;
}

export const Grid: React.FC<GridProps> = ({
  children,
  columns = 3,
  gap = 'sm',
  style,
}) => {
  return (
    <View style={[styles.container, {gap: spacing[gap]}, style]}>
      {React.Children.map(children, (child) => (
        <View style={[styles.item, {width: `${100 / columns}%`}]}>
          {child}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  item: {
    padding: 2,
  },
});

export default Grid;
