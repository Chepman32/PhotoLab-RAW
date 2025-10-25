/**
 * Histogram Component
 * RGB histogram using Skia for smooth rendering
 */

import React from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import {Canvas, Path, Skia, Group} from '@shopify/react-native-skia';
import {lightTheme, LAYOUT} from '@theme';

interface HistogramProps {
  data: {
    red: number[];
    green: number[];
    blue: number[];
  };
  width?: number;
  height?: number;
}

export const Histogram: React.FC<HistogramProps> = ({
  data,
  width = Dimensions.get('window').width,
  height = LAYOUT.editorHistogramHeight,
}) => {
  const createHistogramPath = (values: number[], color: string) => {
    const path = Skia.Path.Make();
    const binWidth = width / values.length;
    const maxValue = Math.max(...values);

    path.moveTo(0, height);

    values.forEach((value, index) => {
      const x = index * binWidth;
      const y = height - (value / maxValue) * height;
      path.lineTo(x, y);
    });

    path.lineTo(width, height);
    path.close();

    return path;
  };

  return (
    <View style={[styles.container, {width, height}]}>
      <Canvas style={{width, height}}>
        <Group opacity={0.5} blendMode="screen">
          {/* Red channel */}
          <Path
            path={createHistogramPath(data.red, '#FF0000')}
            color="rgba(255, 0, 0, 0.5)"
            style="fill"
          />
          {/* Green channel */}
          <Path
            path={createHistogramPath(data.green, '#00FF00')}
            color="rgba(0, 255, 0, 0.5)"
            style="fill"
          />
          {/* Blue channel */}
          <Path
            path={createHistogramPath(data.blue, '#0000FF')}
            color="rgba(0, 0, 255, 0.5)"
            style="fill"
          />
        </Group>
      </Canvas>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 8,
    overflow: 'hidden',
  },
});

export default Histogram;
