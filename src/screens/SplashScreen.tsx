/**
 * Splash Screen
 * Animated logo with particle effects using Skia
 */

import React, {useEffect} from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import {Canvas, Circle, Group, useLoop} from '@shopify/react-native-skia';
import {useSharedValue, withSpring, withSequence, withTiming} from 'react-native-reanimated';
import {lightTheme} from '@theme';

const {width, height} = Dimensions.get('window');

interface Particle {
  x: number;
  y: number;
  radius: number;
  color: string;
  delay: number;
}

export const SplashScreen: React.FC<{onFinish: () => void}> = ({onFinish}) => {
  const progress = useLoop({duration: 2000});

  // Generate particles for logo breakdown/reassembly effect
  const particles: Particle[] = Array.from({length: 50}, (_, i) => ({
    x: width / 2 + (Math.random() - 0.5) * 100,
    y: height / 2 + (Math.random() - 0.5) * 100,
    radius: Math.random() * 4 + 2,
    color: [
      lightTheme.colors.primary,
      lightTheme.colors.secondary,
      lightTheme.colors.accent,
    ][Math.floor(Math.random() * 3)],
    delay: i * 20,
  }));

  useEffect(() => {
    // Navigate to main app after animation
    const timer = setTimeout(() => {
      onFinish();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <Canvas style={styles.canvas}>
        <Group>
          {particles.map((particle, index) => {
            const cx = useSharedValue(particle.x);
            const cy = useSharedValue(particle.y);
            const r = useSharedValue(0);

            // Animate particles: expand from center, then reassemble
            useEffect(() => {
              setTimeout(() => {
                // Explosion phase
                cx.value = withSpring(particle.x + (Math.random() - 0.5) * 200);
                cy.value = withSpring(particle.y + (Math.random() - 0.5) * 200);
                r.value = withSpring(particle.radius);

                // Reassemble phase
                setTimeout(() => {
                  cx.value = withSpring(width / 2);
                  cy.value = withSpring(height / 2);
                  r.value = withTiming(0, {duration: 500});
                }, 1000);
              }, particle.delay);
            }, []);

            return (
              <Circle
                key={index}
                cx={cx}
                cy={cy}
                r={r}
                color={particle.color}
                opacity={0.8}
              />
            );
          })}

          {/* Center logo circle */}
          <Circle
            cx={width / 2}
            cy={height / 2}
            r={50}
            color={lightTheme.colors.primary}
          />
        </Group>
      </Canvas>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.colors.background,
  },
  canvas: {
    flex: 1,
  },
});

export default SplashScreen;
