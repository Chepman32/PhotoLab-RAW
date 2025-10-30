/**
 * Container Component
 * Content container with padding
 */

import React from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import {spacing} from '@theme';

interface ContainerProps {
  children: React.ReactNode;
  padding?: keyof typeof spacing;
  style?: ViewStyle;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  padding = 'md',
  style,
}) => {
  return (
    <View style={[styles.container, {padding: spacing[padding]}, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default Container;
