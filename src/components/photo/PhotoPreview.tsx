/**
 * PhotoPreview Component
 * Standard photo preview with loading state
 */

import React, {useState} from 'react';
import {View, Image, StyleSheet, ActivityIndicator, Text} from 'react-native';
import {lightTheme, spacing} from '@theme';

interface PhotoPreviewProps {
  uri: string;
  aspectRatio?: number;
  resizeMode?: 'cover' | 'contain' | 'stretch';
  onLoad?: () => void;
  onError?: () => void;
  placeholder?: React.ReactNode;
}

export const PhotoPreview: React.FC<PhotoPreviewProps> = ({
  uri,
  aspectRatio = 3 / 2,
  resizeMode = 'cover',
  onLoad,
  onError,
  placeholder,
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleLoad = () => {
    setLoading(false);
    onLoad?.();
  };

  const handleError = () => {
    setLoading(false);
    setError(true);
    onError?.();
  };

  return (
    <View style={[styles.container, {aspectRatio}]}>
      {loading && (
        <View style={styles.loadingContainer}>
          {placeholder || <ActivityIndicator size="large" color={lightTheme.colors.primary} />}
        </View>
      )}
      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Failed to load image</Text>
        </View>
      ) : (
        <Image
          source={{uri}}
          style={styles.image}
          resizeMode={resizeMode}
          onLoad={handleLoad}
          onError={handleError}
          accessibilityRole="image"
          accessibilityLabel="Photo preview"
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: lightTheme.colors.surface,
  },
  errorContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: lightTheme.colors.surfaceVariant,
  },
  errorText: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.textSecondary,
  },
});

export default PhotoPreview;
