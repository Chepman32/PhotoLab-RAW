/**
 * Editor Screen
 * RAW photo editor with adjustment controls
 */

import React, {useEffect, useState} from 'react';
import {
  View,
  ScrollView,
  Image,
  StyleSheet,
  SafeAreaView,
  Text,
  Dimensions,
} from 'react-native';
import {Slider, Histogram, Button, Card} from '@components';
import {useDevelopStore} from '@store';
import {lightTheme, spacing, LAYOUT} from '@theme';

const {width} = Dimensions.get('window');

// Mock histogram data
const mockHistogram = {
  red: Array.from({length: 256}, (_, i) => Math.random() * 100),
  green: Array.from({length: 256}, (_, i) => Math.random() * 100),
  blue: Array.from({length: 256}, (_, i) => Math.random() * 100),
};

export const EditorScreen: React.FC<{route: any; navigation: any}> = ({
  route,
  navigation,
}) => {
  const {assetId} = route.params;
  const {currentEdit, loadAsset, updateEdit, undo, redo, resetEdit, compareMode, toggleCompareMode} =
    useDevelopStore();

  useEffect(() => {
    loadAsset(assetId);
  }, [assetId]);

  if (!currentEdit) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Button title="← Back" onPress={() => navigation.goBack()} variant="ghost" size="small" />
        <Text style={styles.title}>Edit</Text>
        <Button title="Done" onPress={() => navigation.goBack()} size="small" />
      </View>

      {/* Preview */}
      <View style={styles.previewContainer}>
        <Image
          source={{uri: `file:///photos/preview/${assetId}.jpg`}}
          style={styles.preview}
          resizeMode="contain"
        />
        {compareMode && (
          <View style={styles.compareOverlay}>
            <Text style={styles.compareLabel}>Original</Text>
          </View>
        )}
      </View>

      {/* Histogram */}
      <View style={styles.histogramContainer}>
        <Histogram data={mockHistogram} width={width - spacing.md * 2} height={80} />
      </View>

      {/* Controls */}
      <ScrollView
        style={styles.controls}
        contentContainerStyle={styles.controlsContent}
        showsVerticalScrollIndicator={false}>
        <Card elevation="small" padding="md">
          <Text style={styles.sectionTitle}>Basic</Text>
          <Slider
            label="Exposure"
            value={currentEdit.exposure}
            min={-5}
            max={5}
            step={0.1}
            onChange={value => updateEdit({exposure: value})}
            unit=" EV"
          />
          <Slider
            label="Contrast"
            value={currentEdit.contrast}
            min={-100}
            max={100}
            onChange={value => updateEdit({contrast: value})}
          />
          <Slider
            label="Highlights"
            value={currentEdit.highlights}
            min={-100}
            max={100}
            onChange={value => updateEdit({highlights: value})}
          />
          <Slider
            label="Shadows"
            value={currentEdit.shadows}
            min={-100}
            max={100}
            onChange={value => updateEdit({shadows: value})}
          />
        </Card>

        <Card elevation="small" padding="md" style={{marginTop: spacing.md}}>
          <Text style={styles.sectionTitle}>Color</Text>
          <Slider
            label="Temperature"
            value={currentEdit.temperature}
            min={2000}
            max={10000}
            step={50}
            onChange={value => updateEdit({temperature: value})}
            unit=" K"
          />
          <Slider
            label="Tint"
            value={currentEdit.tint}
            min={-150}
            max={150}
            onChange={value => updateEdit({tint: value})}
          />
          <Slider
            label="Vibrance"
            value={currentEdit.vibrance}
            min={-100}
            max={100}
            onChange={value => updateEdit({vibrance: value})}
          />
          <Slider
            label="Saturation"
            value={currentEdit.saturation}
            min={-100}
            max={100}
            onChange={value => updateEdit({saturation: value})}
          />
        </Card>

        <Card elevation="small" padding="md" style={{marginTop: spacing.md}}>
          <Text style={styles.sectionTitle}>Details</Text>
          <Slider
            label="Sharpness"
            value={currentEdit.sharpness}
            min={0}
            max={150}
            onChange={value => updateEdit({sharpness: value})}
          />
          <Slider
            label="Clarity"
            value={currentEdit.clarity}
            min={-100}
            max={100}
            onChange={value => updateEdit({clarity: value})}
          />
          <Slider
            label="Noise Reduction"
            value={currentEdit.noise_reduction}
            min={0}
            max={100}
            onChange={value => updateEdit({noise_reduction: value})}
          />
        </Card>

        {/* Action buttons */}
        <View style={styles.actions}>
          <Button title="Reset" onPress={resetEdit} variant="outline" />
          <Button title="Compare" onPress={toggleCompareMode} variant="secondary" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.colors.divider,
  },
  title: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.text,
  },
  previewContainer: {
    height: 300,
    backgroundColor: lightTheme.colors.surface,
    position: 'relative',
  },
  preview: {
    width: '100%',
    height: '100%',
  },
  compareOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  compareLabel: {
    ...lightTheme.typography.title2,
    color: '#FFFFFF',
  },
  histogramContainer: {
    padding: spacing.md,
  },
  controls: {
    flex: 1,
  },
  controlsContent: {
    padding: spacing.md,
  },
  sectionTitle: {
    ...lightTheme.typography.title3,
    color: lightTheme.colors.text,
    marginBottom: spacing.md,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
});

export default EditorScreen;
